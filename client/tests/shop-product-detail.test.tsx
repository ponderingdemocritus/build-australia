// @vitest-environment jsdom
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import type { ShopifyProduct } from '../src/lib/shopify/types';

const shopCartState = {
  addLine: vi.fn(),
};

vi.mock('../src/components/react/shop/cart-store', () => ({
  useShopCart: () => shopCartState,
}));

vi.mock('../src/components/react/shop/useShopifyProduct', () => ({
  useShopifyProduct: () => ({ product: null, loading: false, error: null }),
}));

vi.mock('embla-carousel-react', () => ({
  default: () => [vi.fn(), null],
}));

import { ShopProductDetail } from '../src/components/react/shop/ShopProductDetail';

const product = (overrides: Partial<ShopifyProduct> = {}): ShopifyProduct => ({
  id: 'gid://shopify/Product/product-id',
  handle: 'build-australia-tee',
  title: 'Build Australia Tee',
  description: 'A tee for builders.',
  descriptionHtml: '<p>A tee for builders.</p>',
  availableForSale: true,
  tags: ['apparel'],
  productType: 'Tee',
  vendor: 'Build Australia',
  featuredImage: {
    url: 'https://cdn.shopify.com/tee.jpg',
    altText: 'Tee',
    width: 800,
    height: 800,
  },
  images: [
    {
      url: 'https://cdn.shopify.com/tee.jpg',
      altText: 'Tee',
      width: 800,
      height: 800,
    },
  ],
  variants: [
    {
      id: 'gid://shopify/ProductVariant/small',
      title: 'Small',
      availableForSale: true,
      price: { amount: '50.0', currencyCode: 'AUD' },
      compareAtPrice: null,
      selectedOptions: [{ name: 'Size', value: 'Small' }],
      image: null,
    },
    {
      id: 'gid://shopify/ProductVariant/large',
      title: 'Large',
      availableForSale: false,
      price: { amount: '50.0', currencyCode: 'AUD' },
      compareAtPrice: null,
      selectedOptions: [{ name: 'Size', value: 'Large' }],
      image: null,
    },
  ],
  priceRange: {
    minVariantPrice: { amount: '50.0', currencyCode: 'AUD' },
    maxVariantPrice: { amount: '50.0', currencyCode: 'AUD' },
  },
  accordion: [],
  ...overrides,
});

describe('ShopProductDetail', () => {
  beforeEach(() => {
    shopCartState.addLine.mockReset();
  });

  test('disables add to cart for a sold-out product', () => {
    render(<ShopProductDetail initialProduct={product({ availableForSale: false })} />);

    expect(screen.getByText('Sold Out')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /add to cart/i })).not.toBeInTheDocument();
  });

  test('disables unavailable variant options', () => {
    render(<ShopProductDetail initialProduct={product()} />);

    expect(screen.getByRole('button', { name: 'Large' })).toBeDisabled();
  });

  test('keeps quantity at one or higher', async () => {
    const user = userEvent.setup();
    render(<ShopProductDetail initialProduct={product()} />);

    const quantity = screen.getByLabelText('Qty');
    await user.clear(quantity);
    await user.type(quantity, '0');

    expect(quantity).toHaveValue(1);
  });

  test('adds the selected variant and quantity to the Shopify cart', async () => {
    shopCartState.addLine.mockResolvedValueOnce(null);
    const user = userEvent.setup();
    render(<ShopProductDetail initialProduct={product()} />);

    const quantity = screen.getByLabelText('Qty');
    await user.clear(quantity);
    await user.type(quantity, '2');
    await user.click(screen.getByRole('button', { name: /add to cart/i }));

    expect(shopCartState.addLine).toHaveBeenCalledWith('gid://shopify/ProductVariant/small', 2);
    await waitFor(() => {
      expect(screen.getByText('Added to cart.')).toBeInTheDocument();
    });
  });

  test('shows add-to-cart errors', async () => {
    shopCartState.addLine.mockRejectedValueOnce(new Error('Only 1 item is available.'));
    const user = userEvent.setup();
    render(<ShopProductDetail initialProduct={product()} />);

    await user.click(screen.getByRole('button', { name: /add to cart/i }));

    await waitFor(() => {
      expect(screen.getByText('Only 1 item is available.')).toBeInTheDocument();
    });
  });
});
