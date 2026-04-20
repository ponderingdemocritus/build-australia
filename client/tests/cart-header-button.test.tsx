// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';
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

import { CartHeaderButton } from '../src/components/react/shop/CartHeaderButton';

describe('CartHeaderButton', () => {
  test('renders the cart trigger at mobile breakpoints', () => {
    render(<CartHeaderButton />);

    const button = screen.getByRole('button', { name: /open cart/i });
    expect(button).toHaveClass('flex');
    expect(button).not.toHaveClass('hidden');
    expect(button).not.toHaveClass('lg:flex');
  });
});
