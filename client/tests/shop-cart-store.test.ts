// @vitest-environment jsdom
import { beforeEach, describe, expect, test, vi } from 'vitest';
import type { ShopifyCart } from '../src/lib/shopify/types';

// Node 22+ ships a minimal localStorage that lacks .clear()/.removeItem().
// Replace it with a proper in-memory implementation so the cart-store code works.
const storage = new Map<string, string>();
const localStorageShim: Storage = {
  getItem: (key: string) => storage.get(key) ?? null,
  setItem: (key: string, value: string) => { storage.set(key, value); },
  removeItem: (key: string) => { storage.delete(key); },
  clear: () => { storage.clear(); },
  get length() { return storage.size; },
  key: (index: number) => [...storage.keys()][index] ?? null,
};
Object.defineProperty(globalThis, 'localStorage', { value: localStorageShim, writable: true });

vi.mock('../src/lib/shopify/cart', () => ({
  addCartLines: vi.fn(),
  createCart: vi.fn(),
  getCart: vi.fn(),
  getFreshCheckoutUrl: vi.fn(),
  removeCartLines: vi.fn(),
  updateCartLines: vi.fn(),
}));

import {
  addCartLines,
  createCart,
  getCart,
  removeCartLines,
  updateCartLines,
} from '../src/lib/shopify/cart';
import {
  CART_CHANGED_EVENT,
  CART_STORAGE_KEY,
  createCartController,
} from '../src/components/react/shop/cart-store';

const cart = (overrides: Partial<ShopifyCart> = {}): ShopifyCart => ({
  id: 'gid://shopify/Cart/cart-id',
  checkoutUrl: 'https://buildaustralia.myshopify.com/cart/c/cart-id',
  totalQuantity: 1,
  lines: [],
  cost: {
    subtotalAmount: { amount: '50.0', currencyCode: 'AUD' },
    totalAmount: { amount: '50.0', currencyCode: 'AUD' },
  },
  ...overrides,
});

describe('shop cart store', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  test('loads an existing cart ID from localStorage', async () => {
    localStorage.setItem(CART_STORAGE_KEY, 'gid://shopify/Cart/cart-id');
    vi.mocked(getCart).mockResolvedValueOnce(cart());

    const controller = createCartController();
    await controller.loadCart();

    expect(getCart).toHaveBeenCalledWith('gid://shopify/Cart/cart-id');
    expect(controller.getSnapshot().cart?.id).toBe('gid://shopify/Cart/cart-id');
  });

  test('creates a cart on first add and persists the new cart ID', async () => {
    vi.mocked(createCart).mockResolvedValueOnce(cart());

    const controller = createCartController();
    await controller.addLine('gid://shopify/ProductVariant/123', 2);

    expect(createCart).toHaveBeenCalledWith({
      lines: [{ merchandiseId: 'gid://shopify/ProductVariant/123', quantity: 2 }],
    });
    expect(localStorage.getItem(CART_STORAGE_KEY)).toBe('gid://shopify/Cart/cart-id');
  });

  test('clears an expired cart ID when Shopify returns no cart', async () => {
    localStorage.setItem(CART_STORAGE_KEY, 'gid://shopify/Cart/expired');
    vi.mocked(getCart).mockResolvedValueOnce(null);

    const controller = createCartController();
    await controller.loadCart();

    expect(localStorage.getItem(CART_STORAGE_KEY)).toBeNull();
    expect(controller.getSnapshot().cart).toBeNull();
  });

  test('dispatches a cart changed event after cart mutations', async () => {
    vi.mocked(createCart).mockResolvedValueOnce(cart());
    const listener = vi.fn();
    window.addEventListener(CART_CHANGED_EVENT, listener);

    const controller = createCartController();
    await controller.addLine('gid://shopify/ProductVariant/123', 1);

    expect(listener).toHaveBeenCalledTimes(1);
  });

  test('updates and removes existing cart lines', async () => {
    localStorage.setItem(CART_STORAGE_KEY, 'gid://shopify/Cart/cart-id');
    vi.mocked(updateCartLines).mockResolvedValueOnce(cart({ totalQuantity: 3 }));
    vi.mocked(removeCartLines).mockResolvedValueOnce(cart({ totalQuantity: 0 }));

    const controller = createCartController();
    await controller.updateLine('gid://shopify/CartLine/line-id', 3);
    await controller.removeLine('gid://shopify/CartLine/line-id');

    expect(updateCartLines).toHaveBeenCalledWith('gid://shopify/Cart/cart-id', [
      { id: 'gid://shopify/CartLine/line-id', quantity: 3 },
    ]);
    expect(removeCartLines).toHaveBeenCalledWith('gid://shopify/Cart/cart-id', [
      'gid://shopify/CartLine/line-id',
    ]);
  });

  test('prevents duplicate add requests while one is in flight', async () => {
    let resolveCreate: (value: ShopifyCart) => void = () => {};
    vi.mocked(createCart).mockReturnValueOnce(
      new Promise((resolve) => {
        resolveCreate = resolve;
      }),
    );

    const controller = createCartController();
    const first = controller.addLine('gid://shopify/ProductVariant/123', 1);
    const second = controller.addLine('gid://shopify/ProductVariant/123', 1);
    resolveCreate(cart());
    await Promise.all([first, second]);

    expect(createCart).toHaveBeenCalledTimes(1);
    expect(addCartLines).not.toHaveBeenCalled();
  });
});
