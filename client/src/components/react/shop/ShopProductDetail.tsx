import { useState, useCallback, useEffect } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import type { ShopifyProduct } from '@/lib/shopify/types';
import { formatPrice, isOnSale } from '@/lib/shopify/helpers';
import { useShopifyProduct } from './useShopifyProduct';
import { ShopProductCard } from './ShopProductCard';
import { useShopCart } from './cart-store';

interface Props {
  initialProduct: ShopifyProduct;
  recommendations?: ShopifyProduct[];
}

export function ShopProductDetail({ initialProduct, recommendations = [] }: Props) {
  const { product: liveProduct } = useShopifyProduct(initialProduct.handle);
  const { addLine } = useShopCart();
  const product = liveProduct || initialProduct;

  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [quantityInput, setQuantityInput] = useState('1');
  const [openAccordions, setOpenAccordions] = useState<Set<number>>(new Set([0]));
  const [addStatus, setAddStatus] = useState<string | null>(null);
  const [addError, setAddError] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false });

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', onSelect);
    onSelect();
    return () => { emblaApi.off('select', onSelect); };
  }, [emblaApi, onSelect]);

  const scrollTo = useCallback(
    (index: number) => {
      if (emblaApi) emblaApi.scrollTo(index);
    },
    [emblaApi],
  );

  const variant = product.variants[selectedVariantIndex];
  const hasMultipleVariants = product.variants.length > 1;
  const quantity = Math.max(1, parseInt(quantityInput, 10) || 1);

  const category = product.tags[0] || product.productType || '';
  const canAddToCart = Boolean(product.availableForSale && variant?.availableForSale);

  const toggleAccordion = (index: number) => {
    setOpenAccordions((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const related = recommendations.slice(0, 4);

  const handleAddToCart = async () => {
    if (!variant || !canAddToCart || adding) return;

    setAdding(true);
    setAddStatus(null);
    setAddError(null);

    try {
      await addLine(variant.id, quantity);
      setAddStatus('Added to cart.');
    } catch (error) {
      setAddError(error instanceof Error ? error.message : 'Unable to add this item to cart.');
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className='relative grid-lines grid-lines--no-left-inner grid-lines--no-right-inner border-t-[0.5px] border-t-bark/40'>
      <div className="mx-auto px-5 lg:px-10 py-16 lg:py-20">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-10">
          {/* Images carousel */}
          <div className="lg:w-1/2">
            {product.images.length > 0 && (
              <>
                {/* Main carousel */}
                <div className="overflow-hidden bg-mist" ref={emblaRef}>
                  <div className="flex will-change-transform">
                    {product.images.map((img) => (
                      <div key={img.url} className="flex-[0_0_100%] min-w-0">
                        <div className="aspect-square">
                          <img
                            src={img.url}
                            alt={img.altText || product.title}
                            className="w-full h-full object-cover"
                            draggable={false}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Thumbnails */}
                {product.images.length > 1 && (
                  <div className="flex gap-2.5 lg:gap-4 mt-4 overflow-x-auto no-scrollbar">
                    {product.images.map((img, i) => (
                      <button
                        key={img.url}
                        type="button"
                        onClick={() => scrollTo(i)}
                        className={`flex-none w-[76px] lg:w-[120px] aspect-square overflow-hidden transition-opacity duration-200 cursor-pointer ${i === selectedIndex ? 'opacity-100' : 'opacity-40'
                          }`}
                      >
                        <img
                          src={img.url}
                          alt={img.altText || ''}
                          className="w-full h-full object-cover pointer-events-none"
                          draggable={false}
                          loading="lazy"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>

          {/* Product info */}
          <div className="lg:w-1/2">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 font-mono text-accents uppercase mb-6">
              <a
                href="/store"
                className="hover:text-bark transition-colors"
              >
                Shop All
              </a>
              {category && (
                <>
                  <span><svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6.25684 4.44824C6.32388 4.44826 6.37485 4.46878 6.42676 4.52051L9.72363 7.81738C9.75945 7.85329 9.7764 7.8817 9.78418 7.90039C9.794 7.92407 9.7998 7.95098 9.7998 7.9834C9.79977 8.0158 9.79405 8.04273 9.78418 8.06641C9.77636 8.08516 9.75963 8.1134 9.72363 8.14941L6.41016 11.4619C6.35845 11.5135 6.31439 11.5283 6.26074 11.5264C6.1979 11.5241 6.14331 11.5027 6.08594 11.4453C6.03395 11.3933 6.01367 11.3416 6.01367 11.2744C6.01374 11.2074 6.03415 11.1564 6.08594 11.1045L9.20703 7.9834L8.97168 7.74707L6.06934 4.84473C6.01782 4.79306 6.00391 4.74895 6.00586 4.69531C6.00816 4.63247 6.02857 4.57788 6.08594 4.52051C6.13801 4.46845 6.18958 4.44824 6.25684 4.44824Z" fill="black" stroke="black" strokeWidth="0.666667" />
                  </svg>
                  </span>
                  <span>{category}</span>
                </>
              )}
              <span><svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6.25684 4.44824C6.32388 4.44826 6.37485 4.46878 6.42676 4.52051L9.72363 7.81738C9.75945 7.85329 9.7764 7.8817 9.78418 7.90039C9.794 7.92407 9.7998 7.95098 9.7998 7.9834C9.79977 8.0158 9.79405 8.04273 9.78418 8.06641C9.77636 8.08516 9.75963 8.1134 9.72363 8.14941L6.41016 11.4619C6.35845 11.5135 6.31439 11.5283 6.26074 11.5264C6.1979 11.5241 6.14331 11.5027 6.08594 11.4453C6.03395 11.3933 6.01367 11.3416 6.01367 11.2744C6.01374 11.2074 6.03415 11.1564 6.08594 11.1045L9.20703 7.9834L8.97168 7.74707L6.06934 4.84473C6.01782 4.79306 6.00391 4.74895 6.00586 4.69531C6.00816 4.63247 6.02857 4.57788 6.08594 4.52051C6.13801 4.46845 6.18958 4.44824 6.25684 4.44824Z" fill="black" stroke="black" strokeWidth="0.666667" />
              </svg>
              </span>
              <span className="text-bark">{product.title}</span>
            </nav>

            {/* Title */}
            <h1 className="text-h3-mobile lg:text-h3 font-bold mb-6">
              {product.title}
            </h1>

            {/* Price */}
            {variant && (
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-paragraphs-mobile">
                  {formatPrice(variant.price)}
                </span>
                {isOnSale(variant) && variant.compareAtPrice && (
                  <span className="text-paragraphs-mobile text-bark/40 line-through">
                    {formatPrice(variant.compareAtPrice)}
                  </span>
                )}
              </div>
            )}

            {/* Short description */}
            {product.description && (
              <p className="text-paragraphs-mobile lg:text-paragraphs text-bark/60 mb-6">
                {product.description}
              </p>
            )}

            {/* Variant selector */}
            {hasMultipleVariants && (
              <div className="mb-6">
                <label className="font-mono text-accents uppercase text-bark/60 tracking-[-0.06em] block mb-3">
                  Options
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v, i) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedVariantIndex(i)}
                      className={`px-4 py-2.5 font-mono text-accents uppercase tracking-[-0.06em] border transition-colors duration-200 ${i === selectedVariantIndex
                        ? 'bg-bark text-mist border-bark'
                        : 'bg-transparent text-bark border-bark/20 hover:border-bark/60'
                        } ${!v.availableForSale ? 'opacity-40 cursor-not-allowed' : ''}`}
                      disabled={!v.availableForSale}
                    >
                      {v.title}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-8">
              <label htmlFor="shop-product-quantity" className="font-mono text-accents uppercase block mb-2">
                Qty
              </label>
              <input
                id="shop-product-quantity"
                type="number"
                min={1}
                value={quantityInput}
                onChange={(e) => {
                  const nextValue = e.target.value;
                  if (nextValue === '') {
                    setQuantityInput('');
                    return;
                  }
                  setQuantityInput(String(Math.max(1, parseInt(nextValue, 10) || 1)));
                }}
                onBlur={() => {
                  setQuantityInput(String(quantity));
                }}
                className="w-16 px-3 py-3 border-[0.5px] border-bark bg-transparent font-mono text-accents text-bark text-center focus:border-bark focus:outline-none transition-colors"
              />
            </div>

            {/* Action buttons */}
            {variant && product.availableForSale && (
              <div className="mb-8 space-y-5">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={!canAddToCart || adding}
                  className="block w-full text-center py-3 bg-bark font-mono text-accents uppercase tracking-[-0.06em] text-mist hover:bg-bark/90 transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {adding ? 'Adding...' : 'Add to Cart'}
                </button>
                {addStatus && (
                  <p className="font-mono text-[11px] uppercase text-bark/60">{addStatus}</p>
                )}
                {addError && (
                  <p className="font-mono text-[11px] uppercase text-clay">{addError}</p>
                )}
              </div>
            )}

            {!product.availableForSale && (
              <div className="mt-8">
                <span className="block w-full text-center py-3.5 border border-bark/20 font-mono text-accents uppercase tracking-[-0.06em] text-bark/40 cursor-not-allowed">
                  Sold Out
                </span>
              </div>
            )}

            {/* Accordion sections */}
            <div className="mt-8 flex flex-col gap-2.5 lg:gap-5">
              {product.accordion && product.accordion.length > 0 ? (
                product.accordion.map((item, i) => (
                  <div
                    key={i}
                    className="rounded-[6px] border-[0.5px] border-bark bg-sand px-5"
                  >
                    <button
                      type="button"
                      onClick={() => toggleAccordion(i)}
                      className="w-full flex justify-between font-mono text-accents uppercase py-5 lg:py-6 gap-6 items-center cursor-pointer"
                    >
                      <span>{item.title}</span>
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        className={`shrink-0 transition-all duration-300 ${openAccordions.has(i) ? 'rotate-45' : ''}`}
                      >
                        <path
                          d="M11.6656 3.74467C11.7817 3.62851 11.8881 3.59068 12.0019 3.59068C12.1154 3.59074 12.2215 3.62813 12.3375 3.74398C12.4536 3.86009 12.4914 3.96661 12.4914 4.08027V11.5104H12.9914L19.9209 11.5097C20.0346 11.5097 20.1411 11.5477 20.2572 11.6637C20.3733 11.7799 20.4112 11.8863 20.4112 12C20.4112 12.1137 20.3733 12.2201 20.2572 12.3363C20.1411 12.4523 20.0346 12.4903 19.9209 12.4903L12.9914 12.4896H12.4914V19.9197C12.4914 20.0334 12.4536 20.1399 12.3375 20.256C12.2215 20.3719 12.1154 20.4093 12.0019 20.4093C11.8881 20.4093 11.7817 20.3715 11.6656 20.2553C11.5495 20.1392 11.5116 20.0327 11.5116 19.919V12.4903H11.0116L4.08212 12.4896C3.96842 12.4896 3.86199 12.4518 3.74583 12.3356C3.62989 12.2196 3.59253 12.1136 3.59253 12C3.59253 11.8864 3.62989 11.7804 3.74583 11.6644C3.86199 11.5482 3.96842 11.5104 4.08212 11.5104L11.0116 11.5097H11.5116V4.08096C11.5116 3.9673 11.5495 3.86077 11.6656 3.74467Z"
                          fill="#463C2E"
                          stroke="#463C2E"
                        />
                      </svg>
                    </button>
                    <div
                      className={`text-paragraphs-mobile lg:text-paragraphs grid transition-all duration-300 ${openAccordions.has(i) ? 'grid-rows-[1fr] py-5' : 'grid-rows-[0fr]'
                        }`}
                    >
                      <div className="overflow-hidden whitespace-pre-line">
                        {item.description}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                ""
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 &&  (
        <div className="border-t border-bark/10">
          <div className=" px-5 lg:px-10 py-16 lg:py-20">
            <h2 className="font-bold text-h3 text-bark mb-10">
              Related Products
            </h2>
            <div className="flex flex-col lg:flex-row gap-5">
              {related.map((p) => (
                <div key={p.id} className="lg:flex-[0_0_325px]">
                  <ShopProductCard product={p} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
