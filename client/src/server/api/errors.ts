import { HTTPException } from 'hono/http-exception';
import type { Context } from 'hono';
import { ZodError } from 'zod';

export const jsonError = (c: Context, status: 400 | 404 | 422 | 429 | 500, code: string, message: string) =>
  c.json({ error: { code, message } }, status);

interface ValidationIssueLike {
  path?: readonly unknown[];
  message: string;
}

const formatIssuePath = (path: readonly unknown[] = []) =>
  path
    .map((segment) => {
      if (segment && typeof segment === 'object' && 'key' in segment) {
        return String((segment as { key: unknown }).key);
      }
      return String(segment);
    })
    .filter(Boolean)
    .join('.');

export const validationIssuesError = (c: Context, issues: readonly ValidationIssueLike[]) =>
  c.json(
    {
      error: {
        code: 'validation_error',
        message: 'Request validation failed',
        issues: issues.map((issue) => ({
          path: formatIssuePath(issue.path),
          message: issue.message,
        })),
      },
    },
    422,
  );

export const validationError = (c: Context, error: ZodError) =>
  c.json(
    {
      error: {
        code: 'validation_error',
        message: 'Request validation failed',
        issues: error.issues.map((issue) => ({
          path: issue.path.join('.'),
          message: issue.message,
        })),
      },
    },
    422,
  );

export const handleError = (err: Error, c: Context) => {
  if (err instanceof HTTPException) {
    return c.json({ error: { code: 'http_error', message: err.message } }, err.status);
  }

  console.error(err);
  return jsonError(c, 500, 'internal_error', 'Internal server error');
};
