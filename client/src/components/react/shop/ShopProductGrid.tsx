import { useState, useMemo, useRef, useEffect } from 'react';
import type { ShopifyProduct } from '@/lib/shopify/types';
import { ShopProductCard } from './ShopProductCard';

interface Props {
  products: ShopifyProduct[];
}

const SORT_OPTIONS = {
  featured: 'Featured',
  'price-asc': 'Price: Low to High',
  'price-desc': 'Price: High to Low',
  'alpha-asc': 'A – Z',
  'alpha-desc': 'Z – A',
};

function ChevronDown({ className = '' }: { className?: string }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fill-rule="evenodd" clip-rule="evenodd" d="M8.32506 10.9709C8.14444 11.1515 7.85166 11.1515 7.67104 10.9709L2.95577 6.25559C2.77516 6.07497 2.77516 5.78218 2.95577 5.60156L3.1738 5.38351C3.35441 5.20289 3.64724 5.20289 3.82786 5.38351L7.99805 9.55372L12.1683 5.38351C12.3489 5.20289 12.6417 5.20289 12.8223 5.38351L13.0403 5.60156C13.221 5.78218 13.221 6.07497 13.0403 6.25559L8.32506 10.9709Z" fill="#463C2E" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14.3995 14.046L14.0459 14.3995C13.8507 14.5948 13.5341 14.5948 13.3388 14.3995L9.27298 10.3336L5.20708 14.3995C5.01186 14.5948 4.69527 14.5948 4.5 14.3995L4.14645 14.0459C3.95118 13.8507 3.95118 13.5341 4.14645 13.3388L8.21233 9.27298L4.14645 5.20708C3.95118 5.01186 3.95118 4.69527 4.14645 4.5L4.5 4.14645C4.69526 3.95119 5.01186 3.95119 5.20708 4.14645L9.27298 8.21233L13.3388 4.14645C13.5341 3.95118 13.8507 3.95118 14.0459 4.14645L14.3995 4.5C14.5948 4.69526 14.5948 5.01186 14.3995 5.20708L10.3336 9.27298L14.3995 13.3388C14.5948 13.5341 14.5948 13.8507 14.3995 14.046Z" fill="#463C2E" />
    </svg>

  );
}

export function ShopProductGrid({ products }: Props) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeTypes, setActiveTypes] = useState<Set<string>>(new Set());
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 0]);
  const [initialized, setInitialized] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [sortOpen, setSortOpen] = useState(false);
  const [typeFilterOpen, setTypeFilterOpen] = useState(true);
  const [priceFilterOpen, setPriceFilterOpen] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setSortOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  useEffect(() => {
    if (mobileFiltersOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileFiltersOpen]);

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    products.forEach((p) => p.tags.forEach((t) => tags.add(t)));
    return Array.from(tags).sort();
  }, [products]);

  const allTypes = useMemo(() => {
    const types = new Set<string>();
    products.forEach((p) => {
      if (p.productType) types.add(p.productType);
    });
    return Array.from(types).sort();
  }, [products]);

  const { minPrice, maxPrice } = useMemo(() => {
    const max = Math.max(0, ...products.map((p) => parseFloat(p.priceRange.maxVariantPrice.amount)));
    return { minPrice: 0, maxPrice: Math.ceil(max) };
  }, [products]);

  useEffect(() => {
    if (!initialized && maxPrice > 0) {
      setPriceRange([minPrice, maxPrice]);
      setInitialized(true);
    }
  }, [minPrice, maxPrice, initialized]);

  const filtered = useMemo(() => {
    let result = products;

    if (activeCategory) {
      result = result.filter((p) => p.tags.includes(activeCategory));
    }

    if (activeTypes.size > 0) {
      result = result.filter((p) => activeTypes.has(p.productType));
    }

    if (initialized) {
      result = result.filter((p) => {
        const price = parseFloat(p.priceRange.minVariantPrice.amount);
        return price >= priceRange[0] && price <= priceRange[1];
      });
    }

    switch (sortBy) {
      case 'price-asc':
        result = [...result].sort(
          (a, b) =>
            parseFloat(a.priceRange.minVariantPrice.amount) -
            parseFloat(b.priceRange.minVariantPrice.amount)
        );
        break;
      case 'price-desc':
        result = [...result].sort(
          (a, b) =>
            parseFloat(b.priceRange.minVariantPrice.amount) -
            parseFloat(a.priceRange.minVariantPrice.amount)
        );
        break;
      case 'alpha-asc':
        result = [...result].sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'alpha-desc':
        result = [...result].sort((a, b) => b.title.localeCompare(a.title));
        break;
    }

    return result;
  }, [products, activeCategory, activeTypes, priceRange, sortBy, initialized]);

  const activeFilters = useMemo(() => {
    const filters: { key: string; label: string; onRemove: () => void }[] = [];
    if (activeCategory) {
      filters.push({
        key: `cat-${activeCategory}`,
        label: activeCategory,
        onRemove: () => setActiveCategory(null),
      });
    }
    activeTypes.forEach((type) => {
      filters.push({
        key: `type-${type}`,
        label: type,
        onRemove: () =>
          setActiveTypes((prev) => {
            const next = new Set(prev);
            next.delete(type);
            return next;
          }),
      });
    });
    return filters;
  }, [activeCategory, activeTypes]);

  const clearAll = () => {
    setActiveCategory(null);
    setActiveTypes(new Set());
    setPriceRange([minPrice, maxPrice]);
    setSortBy('featured');
  };

  const hasActiveFilters =
    activeCategory !== null ||
    activeTypes.size > 0 ||
    (initialized && (priceRange[0] > minPrice || priceRange[1] < maxPrice));

  const toggleType = (type: string) => {
    setActiveTypes((prev) => {
      const next = new Set(prev);
      if (next.has(type)) next.delete(type);
      else next.add(type);
      return next;
    });
  };

  const rangePercent = (val: number) =>
    maxPrice === minPrice ? 0 : ((val - minPrice) / (maxPrice - minPrice)) * 100;


  const thumbPosition = (val: number) => {
    const pct = rangePercent(val);
    return `calc(${pct}% + ${6 - (pct / 100) * 12}px)`;
  };

  const sidebar = (
    <>
      {/* Filters header */}
      <div className="flex items-center justify-between mb-6 lg:px-5">
        <h2 className="text-paragraphs">Filters</h2>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearAll}
            className="font-mono text-accents uppercase"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Category links */}
      {allTags.length > 0 && (
        <div className=" pb-6 lg:px-5">
          <button
            type="button"
            onClick={() => setActiveCategory(null)}
            className={`block w-full text-left font-mono text-accents uppercase py-2 transition-colors cursor-pointer ${!activeCategory ? 'text-bark' : 'text-bark/50 hover:text-bark'
              }`}
          >
            All
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() =>
                setActiveCategory(activeCategory === tag ? null : tag)
              }
              className={`block w-full text-left font-mono text-accents uppercase py-2 transition-colors cursor-pointer ${activeCategory === tag
                ? 'text-bark'
                : 'text-bark/50 hover:text-bark'
                }`}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      {/* Product Type filter */}
      {allTypes.length > 0 && (
        <div className="border-t border-bark/10 pt-5 lg:px-5">
          <button
            type="button"
            onClick={() => setTypeFilterOpen(!typeFilterOpen)}
            className="flex items-center justify-between w-full mb-5"
          >
            <span className="text-paragraphs">
              Product Type
            </span>
            <ChevronDown
              className={`text-bark/60 transition-transform duration-200 ${typeFilterOpen ? 'rotate-180' : ''
                }`}
            />


          </button>
          {typeFilterOpen && (
            <div className=" pb-5 ">
              {allTypes.map((type) => (
                <label
                  key={type}
                  className="flex items-center gap-2 cursor-pointer group py-2"
                >
                  <span
                    className={`w-[18px] h-[18px] border flex items-center justify-center shrink-0 transition-colors ${activeTypes.has(type)
                      ? 'border-bark bg-bark '
                      : 'border-bark/30 group-hover:border-bark/60'
                      }`}
                  >
                  </span>
                  <input
                    type="checkbox"
                    checked={activeTypes.has(type)}
                    onChange={() => toggleType(type)}
                    className="sr-only"
                  />
                  <span className={`font-mono text-accents uppercase  group-hover:text-bark ${activeTypes.has(type) ? ' text-bark ' : ' text-bark/60 '} transition-colors`}>
                    {type}
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Price range */}
      {maxPrice > 0 && (
        <div className="border-t border-bark/10 pt-5 lg:px-5">
          <button
            type="button"
            onClick={() => setPriceFilterOpen(!priceFilterOpen)}
            className="flex items-center justify-between w-full mb-5"
          >
            <span className="text-paragraphs">
              Price
            </span>
            <ChevronDown
              className={`text-bark/60 transition-transform duration-200 ${priceFilterOpen ? 'rotate-180' : ''
                }`}
            />

          </button>
          {priceFilterOpen && (
            <div className="pb-5">
              <div className="relative h-5 flex items-center max-w-[264px]">
                {/* Track background */}
                <div className="absolute w-full h-[4px] bg-[#E4DECC]" />
                {/* Active track */}
                <div
                  className="absolute h-[4px] bg-bark"
                  style={{
                    left: `${rangePercent(priceRange[0])}%`,
                    right: `${100 - rangePercent(priceRange[1])}%`,
                  }}
                />
                {/* Min thumb */}
                <input
                  type="range"
                  min={minPrice}
                  max={maxPrice}
                  value={priceRange[0]}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    if (val <= priceRange[1])
                      setPriceRange([val, priceRange[1]]);
                  }}
                  className="absolute w-full appearance-none bg-transparent pointer-events-none z-3 [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-bark [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:bg-bark [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer"
                />
                {/* Max thumb */}
                <input
                  type="range"
                  min={minPrice}
                  max={maxPrice}
                  value={priceRange[1]}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    if (val >= priceRange[0])
                      setPriceRange([priceRange[0], val]);
                  }}
                  className="absolute w-full appearance-none bg-transparent pointer-events-none z-4 [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-bark [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:bg-bark [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer"
                />
              </div>
              <div className="relative mt-3.5 max-w-[264px] h-4 font-mono text-accents text-bark/60">
                <span
                  className="absolute"
                  style={{ left: thumbPosition(priceRange[0]), transform: 'translateX(-50%)' }}
                >
                  {priceRange[0]}
                </span>
                <span
                  className="absolute"
                  style={{ left: thumbPosition(priceRange[1]), transform: 'translateX(-50%)' }}
                >
                  {priceRange[1]}
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );

  return (
    <div className="flex flex-col lg:flex-row w-full">
      {/* Mobile sidebar overlay */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 lg:hidden"
          onClick={() => setMobileFiltersOpen(false)}
        />
      )}

      {/* Mobile sidebar drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-full bg-mist overflow-y-auto px-5 transform transition-transform duration-300 lg:hidden ${mobileFiltersOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        <div className="flex justify-end pt-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(false)}
            className="p-1 text-bark/60 hover:text-bark"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M15 5L5 15M5 5L15 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        {sidebar}
      </aside>

      {/* Sidebar - desktop */}
      {/* <aside className="hidden lg:block w-1/3 shrink-0 pl-5 pt-10 ">
        {sidebar}
      </aside> */}

      {/* Main content */}
      <div className="w-full  px-2.5 lg:pl-0 pb-16 lg:pb-20 lg:pr-0 pt-5 lg:pt-10">
        {/* Mobile filter button */}
        {/* <div className="border-b border-bark/10 pb-5 mb-5 lg:hidden px-2.5">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-3 py-2.5 bg-sand w-full"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M7 11H17V13H7V11ZM4 7H20V9H4V7ZM10 15H14V17H10V15Z" fill="#463C2E" />
            </svg>
            <span className="text-paragraphs-mobile">Filters</span>
          </button>
        </div> */}

        {/* Top bar: active filter tags + sort */}
        {/* <div className="flex items-start justify-between mb-5 lg:mb-6 min-h-8 px-2.5">
          <div className="flex flex-wrap gap-2">
            {activeFilters.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={f.onRemove}
                className="flex items-center gap-2 px-3 pr-[10px] py-1.5 bg-sand text-bark font-mono text-accents uppercase hover:bg-sand/80 transition-colors cursor-pointer"
              >
                {f.label}
                <CloseIcon />
              </button>
            ))}
          </div>

          <div ref={sortRef} className="relative shrink-0 ml-4">
            <button
              type="button"
              onClick={() => setSortOpen(!sortOpen)}
              className="flex items-center gap-2 font-mono text-accents uppercase text-bark hover:text-bark/70 transition-colors"
            >
              {sortBy === 'featured' ? 'Sort By' : SORT_OPTIONS[sortBy as keyof typeof SORT_OPTIONS]}
              <ChevronDown
                className={`transition-transform duration-200 ${sortOpen ? 'rotate-180' : ''
                  }`}
              />
            </button>
            {sortOpen && (
              <div className="absolute right-0 top-full mt-2 bg-mist border-[0.5px] border-bark z-20 min-w-[180px]">
                {Object.entries(SORT_OPTIONS).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setSortBy(key);
                      setSortOpen(false);
                    }}
                    className={`block w-full text-left px-4 py-2.5 font-mono text-accents uppercase tracking-[-0.06em] hover:bg-sand transition-colors ${sortBy === key ? 'text-bark' : 'text-bark/50'
                      }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div> */}

        {/* Product grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 px-2.5 lg:px-0">
          {filtered.map((product, index) => {
            const pos = index % 3;
            const marginClass =
              pos === 0 ? 'sm:ml-10 sm:mr-5' :
              pos === 1 ? 'sm:mx-5' :
              'sm:mr-10 sm:ml-5';
            return (
              <ShopProductCard key={product.id} product={product} className={marginClass} />
            );
          })}
        </div>

        {filtered.length === 0 && (
          <p className="font-mono text-accents uppercase text-bark/40 tracking-[-0.06em] text-center py-20">
            No products found
          </p>
        )}
      </div>
    </div>
  );
}
