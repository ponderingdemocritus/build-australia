// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test } from 'vitest';
import type { ShopifyProduct } from '../src/lib/shopify/types';
import { ShopProductGrid } from '../src/components/react/shop/ShopProductGrid';

const product = (overrides: Partial<ShopifyProduct>): ShopifyProduct => ({
  id: overrides.id ?? 'gid://shopify/Product/default',
  handle: overrides.handle ?? 'default-product',
  title: overrides.title ?? 'Default Product',
  description: '',
  descriptionHtml: '',
  availableForSale: overrides.availableForSale ?? true,
  tags: overrides.tags ?? [],
  productType: overrides.productType ?? '',
  vendor: 'Build Australia',
  featuredImage: null,
  images: [],
  variants: [
    {
      id: 'gid://shopify/ProductVariant/default',
      title: 'Default Title',
      availableForSale: true,
      price: overrides.priceRange?.minVariantPrice ?? { amount: '10.0', currencyCode: 'AUD' },
      compareAtPrice: null,
      selectedOptions: [],
      image: null,
    },
  ],
  priceRange: overrides.priceRange ?? {
    minVariantPrice: { amount: '10.0', currencyCode: 'AUD' },
    maxVariantPrice: { amount: '10.0', currencyCode: 'AUD' },
  },
  accordion: [],
  ...overrides,
});

const products = [
  product({
    id: 'gid://shopify/Product/tee',
    handle: 'build-australia-tee',
    title: 'Build Australia Tee',
    tags: ['apparel'],
    productType: 'Tee',
    priceRange: {
      minVariantPrice: { amount: '50.0', currencyCode: 'AUD' },
      maxVariantPrice: { amount: '50.0', currencyCode: 'AUD' },
    },
  }),
  product({
    id: 'gid://shopify/Product/flag',
    handle: 'build-australia-flag',
    title: 'Build Australia Flag',
    tags: ['flags'],
    productType: 'Flag',
    availableForSale: false,
    priceRange: {
      minVariantPrice: { amount: '699.0', currencyCode: 'AUD' },
      maxVariantPrice: { amount: '699.0', currencyCode: 'AUD' },
    },
  }),
  product({
    id: 'gid://shopify/Product/sticker',
    handle: 'build-australia-sticker',
    title: 'Build Australia Sticker',
    tags: ['accessories'],
    productType: 'Sticker',
    priceRange: {
      minVariantPrice: { amount: '5.0', currencyCode: 'AUD' },
      maxVariantPrice: { amount: '5.0', currencyCode: 'AUD' },
    },
  }),
];

describe('ShopProductGrid', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  test('search filters products by title', async () => {
    const user = userEvent.setup();
    render(<ShopProductGrid products={products} />);

    await user.type(screen.getByRole('searchbox', { name: /search merchandise/i }), 'tee');

    expect(screen.getByText('Build Australia Tee')).toBeInTheDocument();
    expect(screen.queryByText('Build Australia Flag')).not.toBeInTheDocument();
  });

  test('sorts products by price ascending and descending', async () => {
    const user = userEvent.setup();
    render(<ShopProductGrid products={products} />);

    await user.selectOptions(screen.getByLabelText(/sort products/i), 'price-asc');
    let cards = screen.getAllByTestId('shop-product-card');
    expect(within(cards[0]!).getByText('Build Australia Sticker')).toBeInTheDocument();
    expect(within(cards[2]!).getByText('Build Australia Flag')).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText(/sort products/i), 'price-desc');
    cards = screen.getAllByTestId('shop-product-card');
    expect(within(cards[0]!).getByText('Build Australia Flag')).toBeInTheDocument();
    expect(within(cards[2]!).getByText('Build Australia Sticker')).toBeInTheDocument();
  });

  test('sorts products alphabetically', async () => {
    const user = userEvent.setup();
    render(<ShopProductGrid products={products} />);

    await user.selectOptions(screen.getByLabelText(/sort products/i), 'alpha-asc');

    const cards = screen.getAllByTestId('shop-product-card');
    expect(within(cards[0]!).getByText('Build Australia Flag')).toBeInTheDocument();
    expect(within(cards[2]!).getByText('Build Australia Tee')).toBeInTheDocument();
  });

  test('hides filter controls when Shopify products have no tags or product types', () => {
    render(<ShopProductGrid products={[product({ tags: [], productType: '' })]} />);

    expect(screen.queryByText('Product Type')).not.toBeInTheDocument();
    expect(screen.queryByText('Category')).not.toBeInTheDocument();
  });

  test('shows sold-out labels on unavailable products', () => {
    render(<ShopProductGrid products={products} />);

    const cards = screen.getAllByTestId('shop-product-card');
    const soldOutChip = within(cards[1]!).getByText('Sold out');
    expect(soldOutChip).toBeInTheDocument();
    expect(soldOutChip).toHaveClass('inline-flex');
  });
});
