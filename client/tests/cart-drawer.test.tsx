// @vitest-environment jsdom
import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import type { ShopifyCart } from '../src/lib/shopify/types';

const cartState = {
  cart: null as ShopifyCart | null,
  loading: false,
  mutating: false,
  error: null as string | null,
  loadCart: vi.fn(),
  addLine: vi.fn(),
  updateLine: vi.fn(),
  removeLine: vi.fn(),
  checkout: vi.fn(),
};

vi.mock('../src/components/react/shop/cart-store', () => ({
  useShopCart: () => cartState,
}));

import { CartDrawer } from '../src/components/react/shop/CartDrawer';

const filledCart = (): ShopifyCart => ({
  id: 'gid://shopify/Cart/cart-id',
  checkoutUrl: 'https://buildaustralia.myshopify.com/cart/c/cart-id',
  totalQuantity: 2,
  cost: {
    subtotalAmount: { amount: '100.0', currencyCode: 'AUD' },
    totalAmount: { amount: '100.0', currencyCode: 'AUD' },
  },
  lines: [
    {
      id: 'gid://shopify/CartLine/line-id',
      quantity: 2,
      cost: {
        totalAmount: { amount: '100.0', currencyCode: 'AUD' },
      },
      merchandise: {
        id: 'gid://shopify/ProductVariant/123',
        title: 'Large',
        availableForSale: true,
        price: { amount: '50.0', currencyCode: 'AUD' },
        compareAtPrice: null,
        selectedOptions: [{ name: 'Size', value: 'Large' }],
        image: null,
        product: {
          id: 'gid://shopify/Product/product-id',
          handle: 'build-australia-tee',
          title: 'Build Australia Tee',
          featuredImage: {
            url: 'https://cdn.shopify.com/tee.jpg',
            altText: 'Tee',
            width: 800,
            height: 800,
          },
        },
      },
    },
  ],
});

describe('CartDrawer', () => {
  beforeEach(() => {
    vi.useRealTimers();
    cartState.cart = null;
    cartState.loading = false;
    cartState.mutating = false;
    cartState.error = null;
    cartState.loadCart.mockReset();
    cartState.addLine.mockReset();
    cartState.updateLine.mockReset();
    cartState.removeLine.mockReset();
    cartState.checkout.mockReset();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  test('renders an empty cart state with a store link', () => {
    render(<CartDrawer open onClose={() => {}} />);

    expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /shop merchandise/i })).toHaveAttribute('href', '/store');
  });

  test('renders cart line item details and subtotal', () => {
    cartState.cart = filledCart();

    render(<CartDrawer open onClose={() => {}} />);

    expect(screen.getByText('Build Australia Tee')).toBeInTheDocument();
    expect(screen.getByText('Size: Large')).toBeInTheDocument();
    expect(screen.getAllByText('$100.00')).toHaveLength(2);
    expect(screen.getByText(/subtotal/i)).toBeInTheDocument();
  });

  test('increments and decrements cart line quantities', async () => {
    cartState.cart = filledCart();
    const user = userEvent.setup();

    render(<CartDrawer open onClose={() => {}} />);
    await user.click(screen.getByRole('button', { name: /increase build australia tee quantity/i }));
    await user.click(screen.getByRole('button', { name: /decrease build australia tee quantity/i }));

    expect(cartState.updateLine).toHaveBeenCalledWith('gid://shopify/CartLine/line-id', 3);
    expect(cartState.updateLine).toHaveBeenCalledWith('gid://shopify/CartLine/line-id', 1);
  });

  test('removes a cart line', async () => {
    cartState.cart = filledCart();
    const user = userEvent.setup();

    render(<CartDrawer open onClose={() => {}} />);
    await user.click(screen.getByRole('button', { name: /remove build australia tee/i }));

    expect(cartState.removeLine).toHaveBeenCalledWith('gid://shopify/CartLine/line-id');
  });

  test('animates out before closing', async () => {
    vi.useFakeTimers();
    const onClose = vi.fn();

    render(<CartDrawer open onClose={onClose} />);
    fireEvent.click(screen.getAllByRole('button', { name: /close cart/i })[0]!);

    expect(screen.getByRole('dialog', { name: /shopping cart/i })).toBeInTheDocument();
    expect(onClose).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test('does not leak rejected line mutations from event handlers', async () => {
    cartState.cart = filledCart();
    cartState.updateLine.mockRejectedValueOnce(new Error('Only 1 item is available.'));
    cartState.removeLine.mockRejectedValueOnce(new Error('Unable to remove item.'));
    const user = userEvent.setup();

    render(<CartDrawer open onClose={() => {}} />);
    await user.click(screen.getByRole('button', { name: /increase build australia tee quantity/i }));
    await user.click(screen.getByRole('button', { name: /remove build australia tee/i }));

    expect(cartState.updateLine).toHaveBeenCalledWith('gid://shopify/CartLine/line-id', 3);
    expect(cartState.removeLine).toHaveBeenCalledWith('gid://shopify/CartLine/line-id');
  });

  test('checkout fetches a fresh checkout URL', async () => {
    cartState.cart = filledCart();
    cartState.checkout.mockResolvedValueOnce('https://buildaustralia.myshopify.com/cart/c/fresh');
    const redirect = vi.fn();
    const user = userEvent.setup();

    render(<CartDrawer open onClose={() => {}} onCheckoutRedirect={redirect} />);
    await user.click(screen.getByRole('button', { name: /checkout/i }));

    expect(cartState.checkout).toHaveBeenCalledTimes(1);
    expect(redirect).toHaveBeenCalledWith('https://buildaustralia.myshopify.com/cart/c/fresh');
  });

  test('shows cart errors without hiding existing cart content', () => {
    cartState.cart = filledCart();
    cartState.error = 'Only 1 item is available.';

    render(<CartDrawer open onClose={() => {}} />);

    expect(screen.getByText('Only 1 item is available.')).toBeInTheDocument();
    expect(screen.getByText('Build Australia Tee')).toBeInTheDocument();
  });
});
