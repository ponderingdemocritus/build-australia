import { useState, useEffect } from 'react';
import type { ShopifyProduct } from '@/lib/shopify/types';
import { normalizeProduct } from '@/lib/shopify/helpers';
import { PRODUCT_BY_HANDLE_QUERY } from '@/lib/shopify/queries';

const SHOPIFY_DOMAIN = (import.meta as any).env?.PUBLIC_SHOPIFY_SHOP || '';
const STOREFRONT_TOKEN = (import.meta as any).env?.PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN || '';
const API_VERSION = '2025-01';

async function clientFetch(handle: string): Promise<ShopifyProduct | null> {
  const endpoint = `https://${SHOPIFY_DOMAIN}/api/${API_VERSION}/graphql.json`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': STOREFRONT_TOKEN,
    },
    body: JSON.stringify({
      query: PRODUCT_BY_HANDLE_QUERY,
      variables: { handle },
    }),
  });

  if (!res.ok) return null;
  const json = await res.json();
  if (json.errors || !json.data?.productByHandle) return null;
  return normalizeProduct(json.data.productByHandle);
}

export function useShopifyProduct(handle: string) {
  const [product, setProduct] = useState<ShopifyProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    clientFetch(handle)
      .then((p) => {
        if (!cancelled) {
          setProduct(p);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => { cancelled = true; };
  }, [handle]);

  return { product, loading, error };
}
