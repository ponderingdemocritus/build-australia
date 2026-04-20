import type {
  ShopifyCart,
  ShopifyProduct,
  ShopifyProductVariant,
  ShopifyPrice,
  ShopifyConnection,
  ShopifyImage,
  AccordionItem,
  ShopifyUserError,
} from './types';

/** Flatten Shopify edges/nodes into a plain array */
export function flattenEdges<T>(connection: ShopifyConnection<T> | undefined): T[] {
  return connection?.edges?.map((edge) => edge.node) ?? [];
}

/** Extract accordion items from the custom.accordion metafield */
function extractAccordion(raw: any): AccordionItem[] {
  const refs = raw?.metafield?.references;
  if (!refs) return [];
  return flattenEdges<any>(refs)
    .map((node: any) => {
      const fields = node.fields || [];
      const title = fields.find((f: any) => f.key === 'title')?.value || '';
      const description = fields.find((f: any) => f.key === 'description')?.value || '';
      return { title, description };
    })
    .filter((item: AccordionItem) => item.title || item.description);
}

/** Normalize a raw Shopify product response (flatten edges/nodes on images and variants) */
export function normalizeProduct(raw: any): ShopifyProduct {
  return {
    ...raw,
    images: flattenEdges<ShopifyImage>(raw.images),
    variants: flattenEdges<ShopifyProductVariant>(raw.variants),
    accordion: extractAccordion(raw),
  };
}

/** Normalize an array of raw products */
export function normalizeProducts(rawProducts: ShopifyConnection<any>): ShopifyProduct[] {
  return flattenEdges(rawProducts).map(normalizeProduct);
}

export class ShopifyUserErrorResponse extends Error {
  userErrors: ShopifyUserError[];

  constructor(userErrors: ShopifyUserError[]) {
    super(userErrors.map((error) => error.message).join(', '));
    this.name = 'ShopifyUserErrorResponse';
    this.userErrors = userErrors;
  }
}

export function throwIfUserErrors(userErrors: unknown): asserts userErrors is [] | undefined {
  if (!Array.isArray(userErrors) || userErrors.length === 0) return;
  throw new ShopifyUserErrorResponse(userErrors as ShopifyUserError[]);
}

/** Normalize a Shopify cart response and flatten line edges */
export function normalizeCart(raw: any): ShopifyCart {
  return {
    ...raw,
    lines: flattenEdges(raw.lines),
  };
}

/** Format a Shopify price as AUD string */
export function formatPrice(price: ShopifyPrice): string {
  const amount = parseFloat(price.amount);
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: price.currencyCode || 'AUD',
  }).format(amount);
}

/** Check if a variant is on sale */
export function isOnSale(variant: ShopifyProductVariant): boolean {
  if (!variant.compareAtPrice) return false;
  return parseFloat(variant.compareAtPrice.amount) > parseFloat(variant.price.amount);
}

/** Build a Shopify cart permalink for direct checkout */
export function getCheckoutUrl(domain: string, variantId: string, quantity = 1): string {
  // Variant IDs from Storefront API are gid://shopify/ProductVariant/123
  // Cart permalinks need just the numeric ID
  const numericId = variantId.split('/').pop();
  return `https://${domain}/cart/${numericId}:${quantity}`;
}
