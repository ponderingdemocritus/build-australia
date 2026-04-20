import type { Context, Next } from 'hono';
import type { ApiEnv } from '../env';
import { jsonError } from '../errors';

const RATE_LIMIT_WINDOW_SECONDS = 3600; // 1 hour
const MAX_SUBMISSIONS_PER_WINDOW = 5;

/**
 * Hash an IP address to a hex string using SHA-256.
 * Returns null if no IP is available.
 */
export async function hashIp(ip: string | null): Promise<string | null> {
  if (!ip) return null;
  const data = new TextEncoder().encode(ip);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/**
 * Extract the client IP from Cloudflare headers, falling back to standard headers.
 */
export function getClientIp(c: Context): string | null {
  return (
    c.req.header('cf-connecting-ip') ??
    c.req.header('x-real-ip') ??
    c.req.header('x-forwarded-for')?.split(',')[0]?.trim() ??
    null
  );
}

/**
 * Rate-limit submissions per IP using the D1 submissions table.
 * If D1 is unavailable, falls back to allowing the request (we don't want to
 * block legitimate users just because the DB is down).
 */
export function rateLimit() {
  return async (c: Context<ApiEnv>, next: Next) => {
    const db = c.env?.DB;
    const ip = getClientIp(c);
    const ipHash = await hashIp(ip);

    // Store the hash on the context so the route handler can persist it.
    c.set('ipHash' as never, ipHash as never);

    if (!db || !ipHash) {
      return next();
    }

    try {
      const cutoff = new Date(Date.now() - RATE_LIMIT_WINDOW_SECONDS * 1000).toISOString();
      const row = await db
        .prepare(
          'SELECT COUNT(*) as cnt FROM manufacturer_submissions WHERE ip_hash = ? AND created_at > ?',
        )
        .bind(ipHash, cutoff)
        .first<{ cnt: number }>();

      if (row && row.cnt >= MAX_SUBMISSIONS_PER_WINDOW) {
        return jsonError(
          c,
          429,
          'rate_limit_exceeded',
          'Too many submissions. Please try again later.',
        );
      }
    } catch (error) {
      // If the rate-limit check fails, let the request through rather than blocking.
      console.error('Rate limit check failed:', error);
    }

    return next();
  };
}
