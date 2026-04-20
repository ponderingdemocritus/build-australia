import type { ApiBindings } from '../env';

interface SearchLogInput {
  query: string;
  resultCount: number;
  userAgent?: string | null;
  ipHash?: string | null;
}

export async function createSearchLog(bindings: ApiBindings, input: SearchLogInput) {
  if (!bindings.DB) {
    throw new Error('D1 binding DB is not configured');
  }

  await bindings.DB.prepare(
    `INSERT INTO search_logs (
      id,
      query,
      found,
      result_count,
      created_at,
      user_agent,
      ip_hash
    ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
  )
    .bind(
      crypto.randomUUID(),
      input.query,
      input.resultCount > 0 ? 1 : 0,
      input.resultCount,
      new Date().toISOString(),
      input.userAgent ?? null,
      input.ipHash ?? null,
    )
    .run();
}
