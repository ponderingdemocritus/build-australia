import { useMemo, useState } from 'react';
import type { ShopifyProduct } from '@/lib/shopify/types';
import { ShopProductCard } from './ShopProductCard';

interface Props {
  products: ShopifyProduct[];
}

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'alpha-asc', label: 'A-Z' },
  { value: 'alpha-desc', label: 'Z-A' },
];

export function ShopProductGrid({ products }: Props) {
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [activeTypes, setActiveTypes] = useState<Set<string>>(new Set());

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    products.forEach((product) => product.tags.forEach((tag) => tags.add(tag)));
    return [...tags].sort();
  }, [products]);

  const allTypes = useMemo(() => {
    const types = new Set<string>();
    products.forEach((product) => {
      if (product.productType) types.add(product.productType);
    });
    return [...types].sort();
  }, [products]);

  const showFilters = allTags.length > 0 || allTypes.length > 0;

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();
    let result = [...products];

    if (search) {
      result = result.filter((product) => {
        const haystack = [product.title, product.productType, ...product.tags].join(' ').toLowerCase();
        return haystack.includes(search);
      });
    }

    if (activeTag) {
      result = result.filter((product) => product.tags.includes(activeTag));
    }

    if (activeTypes.size > 0) {
      result = result.filter((product) => activeTypes.has(product.productType));
    }

    switch (sortBy) {
      case 'price-asc':
        result.sort(
          (a, b) =>
            parseFloat(a.priceRange.minVariantPrice.amount) -
            parseFloat(b.priceRange.minVariantPrice.amount),
        );
        break;
      case 'price-desc':
        result.sort(
          (a, b) =>
            parseFloat(b.priceRange.minVariantPrice.amount) -
            parseFloat(a.priceRange.minVariantPrice.amount),
        );
        break;
      case 'alpha-asc':
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'alpha-desc':
        result.sort((a, b) => b.title.localeCompare(a.title));
        break;
    }

    return result;
  }, [activeTag, activeTypes, products, query, sortBy]);

  const toggleType = (type: string) => {
    setActiveTypes((prev) => {
      const next = new Set(prev);
      if (next.has(type)) next.delete(type);
      else next.add(type);
      return next;
    });
  };

  const clearFilters = () => {
    setQuery('');
    setSortBy('featured');
    setActiveTag(null);
    setActiveTypes(new Set());
  };

  return (
    <div className="w-full px-5 py-8 lg:px-10 lg:py-10">
      <div className="mb-8 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
        <label className="block">
          <span className="mb-2 block font-mono text-accents uppercase text-bark/60">
            Search merchandise
          </span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="w-full border border-bark/30 bg-transparent px-4 py-3 text-paragraphs-mobile outline-none transition-colors focus:border-bark"
          />
        </label>

        <label className="block min-w-[220px]">
          <span className="mb-2 block font-mono text-accents uppercase text-bark/60">
            Sort products
          </span>
          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            className="w-full border border-bark/30 bg-mist px-4 py-3 font-mono text-accents uppercase outline-none transition-colors focus:border-bark"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {showFilters && (
        <div className="mb-8 grid gap-6 border-y border-bark/10 py-5 lg:grid-cols-2">
          {allTags.length > 0 && (
            <div>
              <p className="mb-3 font-mono text-accents uppercase text-bark/60">Category</p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTag(null)}
                  className={`border px-3 py-2 font-mono text-accents uppercase ${
                    activeTag === null ? 'border-bark bg-bark text-mist' : 'border-bark/30 text-bark'
                  }`}
                >
                  All
                </button>
                {allTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                    className={`border px-3 py-2 font-mono text-accents uppercase ${
                      activeTag === tag ? 'border-bark bg-bark text-mist' : 'border-bark/30 text-bark'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}

          {allTypes.length > 0 && (
            <div>
              <p className="mb-3 font-mono text-accents uppercase text-bark/60">Product Type</p>
              <div className="flex flex-wrap gap-3">
                {allTypes.map((type) => (
                  <label key={type} className="flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={activeTypes.has(type)}
                      onChange={() => toggleType(type)}
                      className="h-4 w-4 accent-bark"
                    />
                    <span className="font-mono text-accents uppercase">{type}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {(query || activeTag || activeTypes.size > 0 || sortBy !== 'featured') && (
        <button
          type="button"
          onClick={clearFilters}
          className="mb-6 font-mono text-accents uppercase text-bark/60 underline-offset-4 hover:underline"
        >
          Clear filters
        </button>
      )}

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ShopProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="py-20 text-center font-mono text-accents uppercase tracking-[-0.06em] text-bark/40">
          No products found
        </p>
      )}
    </div>
  );
}
