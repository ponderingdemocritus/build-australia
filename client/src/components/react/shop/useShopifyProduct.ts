import { useState, useEffect } from 'react';
import type { ShopifyProduct } from '@/lib/shopify/types';
import { normalizeProduct } from '@/lib/shopify/helpers';
import { PRODUCT_BY_HANDLE_QUERY } from '@/lib/shopify/queries';
import { getShopifyConfig } from '@/lib/shopify/config';

async function clientFetch(handle: string): Promise<ShopifyProduct | null> {
  const { endpoint, storefrontToken } = getShopifyConfig();

  if (!storefrontToken) return null;

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': storefrontToken,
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
