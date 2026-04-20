// @vitest-environment node
import { describe, expect, test, vi } from 'vitest';
import { createApp } from '../../src/server/api/app';
import {
  getProductDetailBySlug,
  listProducts,
  validateManufacturingData,
} from '../../src/server/api/services/staticManufacturingData';
import { ManufacturerSubmissionCreateSchema } from '../../src/server/api/schemas';
import { buildProductDescription, createProductSchema } from '../../src/lib/seo';
import { PRODUCTS } from '../../src/data/australia-build-database';

const createDb = () => {
  const bind = vi.fn();
  const run = vi.fn(async () => ({ success: true }));
  const prepare = vi.fn(() => ({ bind, run }));
  bind.mockReturnValue({ run });
  return { prepare, bind, run };
};

describe('static manufacturing data adapter', () => {
  test('lists and filters active simplified products including MIXED status', () => {
    validateManufacturingData();

    const mixed = listProducts({ builtInAustralia: 'MIXED' });

    expect(mixed.items).toHaveLength(1);
    expect(mixed.items[0]?.slug).toBe('batteries');
    expect(mixed.items[0]?.builtInAustralia).toBe('MIXED');
    expect(mixed.categories).toContain('Storage');
  });

  test('searches product fields and manufacturer names consistently', () => {
    const byManufacturer = listProducts({ q: 'Tindo' });
    const byWhyNot = listProducts({ q: 'Cell manufacturing' });

    expect(byManufacturer.items.map((product) => product.slug)).toContain('solar-panels');
    expect(byWhyNot.items.map((product) => product.slug)).toContain('batteries');
  });

  test('derives detail relationships from canonical ids', () => {
    const detail = getProductDetailBySlug('houses');

    expect(detail?.product.slug).toBe('houses');
    expect(detail?.manufacturers.map((manufacturer) => manufacturer.id)).toEqual(['M001', 'M002']);
    expect(detail?.links.map((link) => link.id)).toEqual(['L001']);
    expect(detail?.taxonomy?.productId).toBe('P001');
  });
});

describe('manufacturer submission validation', () => {
  test('trims valid input and rejects invalid contact fields', () => {
    const valid = ManufacturerSubmissionCreateSchema.parse({
      productName: '  Solar panels  ',
      manufacturerName: '  Example Solar  ',
      website: 'https://example.com.au',
      contact: 'hello@example.com',
    });

    expect(valid.productName).toBe('Solar panels');
    expect(valid.manufacturerName).toBe('Example Solar');

    expect(() =>
      ManufacturerSubmissionCreateSchema.parse({
        productName: 'Solar panels',
        manufacturerName: 'Example Solar',
        website: 'not-a-url',
        contact: 'not-an-email',
      }),
    ).toThrow();
  });
});

describe('Hono manufacturing API', () => {
  test('serves health, products, search, detail, and OpenAPI routes', async () => {
    const app = createApp();

    const health = await app.request('/api/health');
    const products = await app.request('/api/products?builtInAustralia=MIXED');
    const search = await app.request('/api/search/products?q=solar');
    const detail = await app.request('/api/products/houses');
    const missing = await app.request('/api/products/missing-slug');
    const openapi = await app.request('/api/openapi.json');

    await expect(health.json()).resolves.toMatchObject({ ok: true });
    await expect(products.json()).resolves.toMatchObject({
      total: 1,
      items: [{ slug: 'batteries', builtInAustralia: 'MIXED' }],
    });
    await expect(search.json()).resolves.toMatchObject({
      query: 'solar',
      items: [{ slug: 'solar-panels' }],
    });
    await expect(detail.json()).resolves.toMatchObject({
      product: { slug: 'houses' },
      manufacturers: [{ id: 'M001' }, { id: 'M002' }],
      links: [{ id: 'L001' }],
    });
    expect(missing.status).toBe(404);
    await expect(openapi.json()).resolves.toMatchObject({
      openapi: '3.1.0',
      paths: expect.objectContaining({
        '/products': expect.any(Object),
        '/products/{slug}': expect.any(Object),
        '/search/products': expect.any(Object),
        '/manufacturer-submissions': expect.any(Object),
      }),
    });
  });

  test('persists manufacturer submissions through D1', async () => {
    const db = createDb();
    const app = createApp();

    const response = await app.request(
      '/api/manufacturer-submissions',
      {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          productName: 'Solar panels',
          manufacturerName: 'Example Solar',
          website: 'https://example.com.au',
        }),
      },
      { DB: db },
    );

    expect(response.status).toBe(201);
    await expect(response.json()).resolves.toMatchObject({
      status: 'pending',
      message: 'Submission received',
    });
    expect(db.prepare).toHaveBeenCalledWith(expect.stringContaining('manufacturer_submissions'));
    expect(db.bind).toHaveBeenCalled();
  });

  test('logs no-result searches through D1', async () => {
    const db = createDb();
    const app = createApp();

    const response = await app.request('/api/search/products?q=not-real-product', {}, { DB: db });

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toMatchObject({
      query: 'not-real-product',
      total: 0,
    });
    expect(db.prepare).toHaveBeenCalledWith(expect.stringContaining('search_logs'));
    expect(db.bind).toHaveBeenCalledWith(
      expect.any(String),
      'not-real-product',
      0,
      0,
      expect.any(String),
      null,
      null,
    );
  });

  test('returns documented 422 validation errors', async () => {
    const app = createApp();

    const products = await app.request('/api/products?limit=0');
    const search = await app.request('/api/search/products');
    const submission = await app.request('/api/manufacturer-submissions', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ productName: 'x' }),
    });

    for (const response of [products, search, submission]) {
      expect(response.status).toBe(422);
      await expect(response.json()).resolves.toMatchObject({
        error: {
          code: 'validation_error',
          issues: expect.any(Array),
        },
      });
    }
  });

  test('describes MIXED products as partially built in SEO metadata', () => {
    const product = PRODUCTS.find((item) => item.slug === 'batteries');

    expect(product).toBeTruthy();
    const description = buildProductDescription(product!, []);
    const schema = createProductSchema(
      product!,
      [],
      'https://buildaustralia.com/projects/what-can-australia-build/product/batteries',
      description,
    );

    expect(description).toContain('is partially built in Australia');
    expect(schema.additionalProperty).toContainEqual(
      expect.objectContaining({
        name: 'Built in Australia',
        value: 'Partially',
      }),
    );
  });
});
