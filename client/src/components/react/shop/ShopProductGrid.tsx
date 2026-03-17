import { useState, useMemo } from 'react';
import type { ShopifyProduct } from '@/lib/shopify/types';
import { ShopProductCard } from './ShopProductCard';

interface Props {
  products: ShopifyProduct[];
}

export function ShopProductGrid({ products }: Props) {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    products.forEach((p) => p.tags.forEach((t) => tags.add(t)));
    return Array.from(tags).sort();
  }, [products]);

  const filtered = useMemo(() => {
    if (!activeTag) return products;
    return products.filter((p) => p.tags.includes(activeTag));
  }, [products, activeTag]);

  return (
    <div>
      {/* Tag filter */}
      {allTags.length > 1 && (
        <div className="flex flex-wrap gap-2 mb-10">
          <button
            type="button"
            onClick={() => setActiveTag(null)}
            className={`px-4 py-2 font-mono text-accents uppercase tracking-[-0.06em] border transition-colors duration-200 ${
              !activeTag
                ? 'bg-bark text-mist border-bark'
                : 'bg-transparent text-bark border-bark/20 hover:border-bark/60'
            }`}
          >
            All
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setActiveTag(tag)}
              className={`px-4 py-2 font-mono text-accents uppercase tracking-[-0.06em] border transition-colors duration-200 ${
                activeTag === tag
                  ? 'bg-bark text-mist border-bark'
                  : 'bg-transparent text-bark border-bark/20 hover:border-bark/60'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      {/* Product grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((product) => (
          <ShopProductCard key={product.id} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="font-mono text-accents uppercase text-bark/40 tracking-[-0.06em] text-center py-20">
          No products found
        </p>
      )}
    </div>
  );
}
