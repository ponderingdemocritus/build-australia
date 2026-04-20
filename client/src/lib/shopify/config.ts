export const DEFAULT_SHOPIFY_API_VERSION = '2026-04';

export function getShopifyConfig() {
  const env = (import.meta as any).env ?? {};
  const processEnv = typeof process !== 'undefined' ? process.env : {};
  const shop =
    env.PUBLIC_SHOPIFY_SHOP || processEnv.PUBLIC_SHOPIFY_SHOP || 'buildaustralia.myshopify.com';
  const storefrontToken =
    env.PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN ||
    processEnv.PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN ||
    '';
  const apiVersion =
    env.PUBLIC_SHOPIFY_STOREFRONT_API_VERSION ||
    processEnv.PUBLIC_SHOPIFY_STOREFRONT_API_VERSION ||
    DEFAULT_SHOPIFY_API_VERSION;

  return {
    shop,
    storefrontToken,
    apiVersion,
    endpoint: `https://${shop}/api/${apiVersion}/graphql.json`,
  };
}
