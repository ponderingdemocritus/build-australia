// @vitest-environment node
import { describe, expect, test } from 'vitest';
import {
  formatPrice,
  isOnSale,
  normalizeCart,
  ShopifyUserErrorResponse,
  throwIfUserErrors,
} from '../src/lib/shopify/helpers';
import type { ShopifyProductVariant, ShopifyUserError } from '../src/lib/shopify/types';

const variant = (overrides: Partial<ShopifyProductVariant> = {}): ShopifyProductVariant => ({
  id: 'gid://shopify/ProductVariant/123',
  title: 'Default Title',
  availableForSale: true,
  price: { amount: '50.0', currencyCode: 'AUD' },
  compareAtPrice: null,
  selectedOptions: [],
  image: null,
  ...overrides,
});

describe('Shopify helpers', () => {
  test('formats AUD prices using Australian currency formatting', () => {
    expect(formatPrice({ amount: '50.0', currencyCode: 'AUD' })).toBe('$50.00');
  });

  test('treats missing compare-at price as not on sale', () => {
    expect(isOnSale(variant({ compareAtPrice: null }))).toBe(false);
  });

  test('normalizes Shopify cart edge responses into flat cart lines', () => {
    const cart = normalizeCart({
      id: 'gid://shopify/Cart/cart-id',
      checkoutUrl: 'https://buildaustralia.myshopify.com/cart/c/cart-id',
      totalQuantity: 2,
      cost: {
        subtotalAmount: { amount: '100.0', currencyCode: 'AUD' },
        totalAmount: { amount: '100.0', currencyCode: 'AUD' },
      },
      lines: {
        edges: [
          {
            node: {
              id: 'gid://shopify/CartLine/line-id',
              quantity: 2,
              cost: {
                totalAmount: { amount: '100.0', currencyCode: 'AUD' },
              },
              merchandise: {
                ...variant(),
                product: {
                  id: 'gid://shopify/Product/product-id',
                  handle: 'build-australia-tee',
                  title: 'Build Australia Tee',
                  featuredImage: null,
                },
              },
            },
          },
        ],
      },
    });

    expect(cart.lines).toHaveLength(1);
    expect(cart.lines[0]?.id).toBe('gid://shopify/CartLine/line-id');
    expect(cart.lines[0]?.merchandise.product.handle).toBe('build-australia-tee');
  });

  test('throws a typed Shopify user error when mutations return userErrors', () => {
    const userErrors: ShopifyUserError[] = [
      { field: ['lines', '0', 'quantity'], message: 'Only 1 item is available.' },
    ];

    expect(() => throwIfUserErrors(userErrors)).toThrow(ShopifyUserErrorResponse);
    expect(() => throwIfUserErrors(userErrors)).toThrow('Only 1 item is available.');
  });
});
