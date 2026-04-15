import { getShopifyConfig } from './config';
import {
  CART_BY_ID_QUERY,
  CART_CHECKOUT_URL_QUERY,
  CART_CREATE_MUTATION,
  CART_LINES_ADD_MUTATION,
  CART_LINES_REMOVE_MUTATION,
  CART_LINES_UPDATE_MUTATION,
} from './queries';
import { normalizeCart, throwIfUserErrors } from './helpers';
import type { ShopifyCart } from './types';

export interface CartLineInput {
  merchandiseId: string;
  quantity: number;
}

export interface CartLineUpdateInput {
  id: string;
  quantity: number;
}

export interface CartInput {
  lines?: CartLineInput[];
}

async function cartFetch<T>(query: string, variables: Record<string, unknown>): Promise<T> {
  const { endpoint, storefrontToken } = getShopifyConfig();

  if (!storefrontToken) {
    throw new Error('Missing Shopify env var: PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN must be set');
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': storefrontToken,
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!response.ok) {
    throw new Error(`Shopify API error: ${response.status} ${response.statusText}`);
  }

  const json = await response.json();

  if (json.errors) {
    throw new Error(`Shopify GraphQL error: ${json.errors.map((e: any) => e.message).join(', ')}`);
  }

  return json.data as T;
}

function normalizeMutationCart(
  payload:
    | { cart: unknown; userErrors?: unknown[] }
    | null
    | undefined,
): ShopifyCart {
  if (!payload) {
    throw new Error('Shopify cart mutation returned no payload');
  }

  throwIfUserErrors(payload.userErrors);

  if (!payload.cart) {
    throw new Error('Shopify cart mutation returned no cart');
  }

  return normalizeCart(payload.cart);
}

export async function createCart(input: CartInput = {}): Promise<ShopifyCart> {
  const data = await cartFetch<{ cartCreate: { cart: unknown; userErrors: unknown[] } }>(
    CART_CREATE_MUTATION,
    { input },
  );

  return normalizeMutationCart(data.cartCreate);
}

export async function getCart(cartId: string): Promise<ShopifyCart | null> {
  const data = await cartFetch<{ cart: unknown | null }>(CART_BY_ID_QUERY, { cartId });

  if (!data.cart) return null;
  return normalizeCart(data.cart);
}

export async function addCartLines(
  cartId: string,
  lines: CartLineInput[],
): Promise<ShopifyCart> {
  const data = await cartFetch<{ cartLinesAdd: { cart: unknown; userErrors: unknown[] } }>(
    CART_LINES_ADD_MUTATION,
    { cartId, lines },
  );

  return normalizeMutationCart(data.cartLinesAdd);
}

export async function updateCartLines(
  cartId: string,
  lines: CartLineUpdateInput[],
): Promise<ShopifyCart> {
  const data = await cartFetch<{ cartLinesUpdate: { cart: unknown; userErrors: unknown[] } }>(
    CART_LINES_UPDATE_MUTATION,
    { cartId, lines },
  );

  return normalizeMutationCart(data.cartLinesUpdate);
}

export async function removeCartLines(cartId: string, lineIds: string[]): Promise<ShopifyCart> {
  const data = await cartFetch<{ cartLinesRemove: { cart: unknown; userErrors: unknown[] } }>(
    CART_LINES_REMOVE_MUTATION,
    { cartId, lineIds },
  );

  return normalizeMutationCart(data.cartLinesRemove);
}

export async function getFreshCheckoutUrl(cartId: string): Promise<string> {
  const data = await cartFetch<{ cart: { checkoutUrl: string } | null }>(CART_CHECKOUT_URL_QUERY, {
    cartId,
  });

  if (!data.cart?.checkoutUrl) {
    throw new Error('Shopify cart checkout URL is unavailable');
  }

  return data.cart.checkoutUrl;
}
