// @vitest-environment node
import { beforeEach, describe, expect, test, vi } from 'vitest';
import {
  addCartLines,
  createCart,
  getCart,
  getFreshCheckoutUrl,
  removeCartLines,
  updateCartLines,
} from '../src/lib/shopify/cart';

const fetchMock = vi.fn();

function shopifyResponse(data: unknown) {
  return {
    ok: true,
    json: async () => ({ data }),
  } as Response;
}

function cartNode(overrides: Record<string, unknown> = {}) {
  return {
    id: 'gid://shopify/Cart/cart-id',
    checkoutUrl: 'https://buildaustralia.myshopify.com/cart/c/cart-id',
    totalQuantity: 1,
    cost: {
      subtotalAmount: { amount: '50.0', currencyCode: 'AUD' },
      totalAmount: { amount: '50.0', currencyCode: 'AUD' },
    },
    lines: { edges: [] },
    ...overrides,
  };
}

describe('Shopify cart client', () => {
  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
    vi.stubEnv('PUBLIC_SHOPIFY_SHOP', 'buildaustralia.myshopify.com');
    vi.stubEnv('PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN', 'test-token');
    vi.stubEnv('PUBLIC_SHOPIFY_STOREFRONT_API_VERSION', '2026-04');
  });

  test('createCart posts cartCreate and returns a normalized cart', async () => {
    fetchMock.mockResolvedValueOnce(
      shopifyResponse({
        cartCreate: {
          cart: cartNode(),
          userErrors: [],
        },
      }),
    );

    const cart = await createCart({
      lines: [{ merchandiseId: 'gid://shopify/ProductVariant/123', quantity: 1 }],
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(JSON.parse(fetchMock.mock.calls[0]?.[1]?.body).query).toContain('cartCreate');
    expect(cart.id).toBe('gid://shopify/Cart/cart-id');
    expect(cart.lines).toEqual([]);
  });

  test('addCartLines sends variant IDs and quantities', async () => {
    fetchMock.mockResolvedValueOnce(
      shopifyResponse({
        cartLinesAdd: {
          cart: cartNode({ totalQuantity: 2 }),
          userErrors: [],
        },
      }),
    );

    const cart = await addCartLines('gid://shopify/Cart/cart-id', [
      { merchandiseId: 'gid://shopify/ProductVariant/123', quantity: 2 },
    ]);

    const body = JSON.parse(fetchMock.mock.calls[0]?.[1]?.body);
    expect(body.query).toContain('cartLinesAdd');
    expect(body.variables.lines).toEqual([
      { merchandiseId: 'gid://shopify/ProductVariant/123', quantity: 2 },
    ]);
    expect(cart.totalQuantity).toBe(2);
  });

  test('updateCartLines updates cart line quantity by line ID', async () => {
    fetchMock.mockResolvedValueOnce(
      shopifyResponse({
        cartLinesUpdate: {
          cart: cartNode({ totalQuantity: 3 }),
          userErrors: [],
        },
      }),
    );

    const cart = await updateCartLines('gid://shopify/Cart/cart-id', [
      { id: 'gid://shopify/CartLine/line-id', quantity: 3 },
    ]);

    const body = JSON.parse(fetchMock.mock.calls[0]?.[1]?.body);
    expect(body.query).toContain('cartLinesUpdate');
    expect(body.variables.lines).toEqual([
      { id: 'gid://shopify/CartLine/line-id', quantity: 3 },
    ]);
    expect(cart.totalQuantity).toBe(3);
  });

  test('removeCartLines removes cart line IDs', async () => {
    fetchMock.mockResolvedValueOnce(
      shopifyResponse({
        cartLinesRemove: {
          cart: cartNode({ totalQuantity: 0 }),
          userErrors: [],
        },
      }),
    );

    const cart = await removeCartLines('gid://shopify/Cart/cart-id', [
      'gid://shopify/CartLine/line-id',
    ]);

    const body = JSON.parse(fetchMock.mock.calls[0]?.[1]?.body);
    expect(body.query).toContain('cartLinesRemove');
    expect(body.variables.lineIds).toEqual(['gid://shopify/CartLine/line-id']);
    expect(cart.totalQuantity).toBe(0);
  });

  test('getCart returns null when Shopify has no cart for the ID', async () => {
    fetchMock.mockResolvedValueOnce(shopifyResponse({ cart: null }));

    await expect(getCart('gid://shopify/Cart/missing')).resolves.toBeNull();
  });

  test('getFreshCheckoutUrl returns the latest checkout URL', async () => {
    fetchMock.mockResolvedValueOnce(
      shopifyResponse({
        cart: {
          checkoutUrl: 'https://buildaustralia.myshopify.com/cart/c/fresh',
        },
      }),
    );

    await expect(getFreshCheckoutUrl('gid://shopify/Cart/cart-id')).resolves.toBe(
      'https://buildaustralia.myshopify.com/cart/c/fresh',
    );
  });

  test('mutation userErrors are thrown with the Shopify message', async () => {
    fetchMock.mockResolvedValueOnce(
      shopifyResponse({
        cartLinesAdd: {
          cart: null,
          userErrors: [{ field: ['lines'], message: 'Variant is sold out.' }],
        },
      }),
    );

    await expect(
      addCartLines('gid://shopify/Cart/cart-id', [
        { merchandiseId: 'gid://shopify/ProductVariant/sold-out', quantity: 1 },
      ]),
    ).rejects.toThrow('Variant is sold out.');
  });
});
