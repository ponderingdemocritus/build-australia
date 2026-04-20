// @vitest-environment node
import { afterEach, describe, expect, test, vi } from 'vitest';
import {
  fetchProductBySlug,
  fetchProducts,
  submitManufacturer,
} from '../../src/api/whatAustraliaBuilds';

const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
  vi.restoreAllMocks();
});

const jsonResponse = (body: unknown, init: ResponseInit = {}) =>
  new Response(JSON.stringify(body), {
    headers: { 'content-type': 'application/json' },
    status: 200,
    ...init,
  });

describe('whatAustraliaBuilds API wrapper', () => {
  test('fetches products through the same-origin API base path', async () => {
    const fetchMock = vi.fn(async () =>
      jsonResponse({
        items: [],
        total: 0,
        limit: 100,
        offset: 0,
        categories: [],
      }),
    );
    globalThis.fetch = fetchMock as typeof fetch;

    await expect(fetchProducts({ builtInAustralia: 'MIXED' })).resolves.toMatchObject({
      total: 0,
    });

    const request = fetchMock.mock.calls[0]?.[0] as unknown as Request;
    expect(request.url).toBe('http://localhost:3000/api/products?builtInAustralia=MIXED');
  });

  test('throws API errors from failed generated client responses', async () => {
    globalThis.fetch = vi.fn(async () =>
      jsonResponse({ error: { code: 'not_found', message: 'Product not found' } }, { status: 404 }),
    ) as typeof fetch;

    await expect(fetchProductBySlug('missing')).rejects.toThrow('Product not found');
  });

  test('submits manufacturer suggestions with empty optional fields removed', async () => {
    const fetchMock = vi.fn(async () =>
      jsonResponse(
        {
          id: 'submission-1',
          status: 'pending',
          message: 'Submission received',
        },
        { status: 201 },
      ),
    );
    globalThis.fetch = fetchMock as typeof fetch;

    await expect(
      submitManufacturer({
        productName: 'Solar panels',
        manufacturerName: 'Example Solar',
        website: '',
        location: '',
      }),
    ).resolves.toMatchObject({ id: 'submission-1' });

    const request = fetchMock.mock.calls[0]?.[0] as unknown as Request;
    await expect(request.json()).resolves.toEqual({
      productName: 'Solar panels',
      manufacturerName: 'Example Solar',
    });
  });
});
