import { expect, test } from '@playwright/test';

test('serves the full site instead of the teaser redirect', async ({ page }) => {
  await page.goto('/projects/what-can-australia-build/');

  await expect(page).toHaveURL(/\/projects\/what-can-australia-build\/?$/);
  await expect(page.getByRole('heading', { name: /what can australia build/i })).toBeAttached();
  await expect(page.getByRole('textbox', { name: 'SEARCH PRODUCTS' })).toBeVisible({
    timeout: 15_000,
  });
  await expect(page.getByText('Houses')).toBeVisible();
});

test('browser client reads products from the Hono API', async ({ page }) => {
  const productsResponse = page.waitForResponse((response) =>
    response.url().includes('/api/products') && response.status() === 200,
  );

  await page.goto('/projects/what-can-australia-build/');
  const response = await productsResponse;
  const body = await response.json();

  expect(body.total).toBeGreaterThan(0);
  expect(body.items.map((product: { slug: string }) => product.slug)).toContain('houses');
});

test('API exposes products and OpenAPI schema', async ({ request }) => {
  const health = await request.get('/api/health');
  await expect(health).toBeOK();
  await expect(await health.json()).toMatchObject({ ok: true });

  const products = await request.get('/api/products?builtInAustralia=MIXED');
  await expect(products).toBeOK();
  await expect(await products.json()).toMatchObject({
    total: 1,
    items: [{ slug: 'batteries', builtInAustralia: 'MIXED' }],
  });

  const openapi = await request.get('/api/openapi.json');
  await expect(openapi).toBeOK();
  const spec = await openapi.json();
  expect(spec.openapi).toBe('3.1.0');
  expect(spec.paths).toHaveProperty('/products');
  expect(spec.paths).toHaveProperty('/manufacturer-submissions');
});

test('manufacturer submissions persist through the Pages Function D1 binding', async ({ request }) => {
  const response = await request.post('/api/manufacturer-submissions', {
    data: {
      productName: 'Solar panels',
      manufacturerName: 'Playwright Solar',
      website: 'https://example.com.au',
      location: 'Adelaide, SA',
    },
  });

  await expect(response).toBeOK();
  await expect(await response.json()).toMatchObject({
    status: 'pending',
    message: 'Submission received',
  });
});
