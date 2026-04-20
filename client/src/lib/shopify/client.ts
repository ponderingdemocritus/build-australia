import { getShopifyConfig } from './config';

export async function shopifyFetch<T>(
  query: string,
  variables: Record<string, unknown> = {},
): Promise<T> {
  const { shop, storefrontToken, endpoint } = getShopifyConfig();

  if (!shop || !storefrontToken) {
    throw new Error(
      'Missing Shopify env vars: PUBLIC_SHOPIFY_SHOP and PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN must be set',
    );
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
