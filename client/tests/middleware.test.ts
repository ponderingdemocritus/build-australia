import { describe, expect, test, vi } from 'vitest';
import { onRequest } from '../functions/_middleware';

async function runMiddleware(pathname: string) {
  const next = vi.fn(async () => new Response('next', { status: 200 }));
  const response = await onRequest({
    request: new Request(`https://build-australia.pages.dev${pathname}`),
    next,
  });
  return { response, next };
}

describe('teaser middleware', () => {
  test('allows store index through the teaser gate', async () => {
    const { response, next } = await runMiddleware('/store');

    expect(next).toHaveBeenCalledTimes(1);
    expect(response.status).toBe(200);
  });

  test('allows store product pages through the teaser gate', async () => {
    const { response, next } = await runMiddleware('/store/product/build-australia-tee');

    expect(next).toHaveBeenCalledTimes(1);
    expect(response.status).toBe(200);
  });

  test('continues redirecting non-store pages to teaser', async () => {
    const { response, next } = await runMiddleware('/about');

    expect(next).not.toHaveBeenCalled();
    expect(response.status).toBe(302);
    expect(response.headers.get('location')).toBe('https://build-australia.pages.dev/teaser');
  });
});
