import { useState } from 'react';
import type { ShopifyProduct, ShopifyProductVariant } from '@/lib/shopify/types';
import { formatPrice, isOnSale, getCheckoutUrl } from '@/lib/shopify/helpers';
import { useShopifyProduct } from './useShopifyProduct';

interface Props {
  /** Build-time product data (shown immediately) */
  initialProduct: ShopifyProduct;
  imageFit?: 'cover' | 'contain';
}

export function ShopProductDetail({ initialProduct, imageFit = 'cover' }: Props) {
  // Live data replaces build-time data once loaded
  const { product: liveProduct } = useShopifyProduct(initialProduct.handle);
  const product = liveProduct || initialProduct;

  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const variant: ShopifyProductVariant | undefined = product.variants[selectedVariantIndex];
  const hasMultipleVariants = product.variants.length > 1;
  const domain = (import.meta as any).env?.PUBLIC_SHOPIFY_SHOP || '';

  return (
    <div className="max-w-6xl mx-auto px-5 lg:px-10 py-16">


      <a href="/store"
        className="inline-flex items-center gap-2 font-mono text-accents uppercase text-bark/60 hover:text-bark transition-colors duration-300 mb-10"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15.1991 17.7225C14.8291 18.0925 14.2294 18.0925 13.8594 17.7225L8.80674 12.6698C8.43676 12.2999 8.43676 11.7001 8.80674 11.3302L13.8594 6.27748C14.2294 5.90751 14.8291 5.90751 15.1991 6.27748C15.5691 6.64746 15.5691 7.24716 15.1991 7.61714L10.8162 12L15.1991 16.3829C15.5691 16.7528 15.5691 17.3525 15.1991 17.7225Z" fill="#463C2E" />
        </svg>

        <span>BACK TO STORE</span>
      </a>


      <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
        {/* Images */}
        <div className="lg:w-1/2">
          {product.images.length > 0 && (
            <>
              <div className="aspect-square overflow-hidden bg-sand border border-bark/10">
                <img
                  src={product.images[selectedImageIndex]?.url}
                  alt={product.images[selectedImageIndex]?.altText || product.title}
                  className="w-full h-full object-cover"
                />
              </div>
              {product.images.length > 1 && (
                <div className="flex gap-2 mt-4 overflow-x-auto no-scrollbar">
                  {product.images.map((img, i) => (
                    <button
                      key={img.url}
                      type="button"
                      onClick={() => setSelectedImageIndex(i)}
                      className={`w-20 h-20 flex-shrink-0 border overflow-hidden ${i === selectedImageIndex
                        ? 'border-bark'
                        : 'border-bark/10 hover:border-bark/40'
                        } transition-colors duration-200`}
                    >
                      <img
                        src={img.url}
                        alt={img.altText || ''}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* Details */}
        <div className="lg:w-1/2">
          <h1 className="font-heading text-h3-mobile lg:text-h3 text-bark">
            {product.title}
          </h1>

          {/* Price */}
          {variant && (
            <div className="mt-6 flex items-baseline gap-3">
              <span className="text-paragraphs text-bark">
                {formatPrice(variant.price)}
              </span>
              {isOnSale(variant) && variant.compareAtPrice && (
                <span className="text-paragraphs-mobile text-bark/40 line-through">
                  {formatPrice(variant.compareAtPrice)}
                </span>
              )}
            </div>
          )}

          {/* Availability */}
          <div className="mt-4">
            {product.availableForSale ? (
              <span className="font-mono text-accents uppercase text-gumleaf tracking-[-0.06em]">
                In Stock
              </span>
            ) : (
              <span className="font-mono text-accents uppercase text-clay tracking-[-0.06em]">
                Sold Out
              </span>
            )}
          </div>

          {/* Variant selector */}
          {hasMultipleVariants && (
            <div className="mt-8">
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

          {/* Buy button */}
          {variant && product.availableForSale && (
            <a
              href={getCheckoutUrl(domain, variant.id)}
              className="mt-10 inline-block bg-bark text-mist py-3.5 px-8 font-mono uppercase text-accents tracking-[-0.06em] hover:opacity-80 transition-opacity duration-300"
            >
              Buy Now
            </a>
          )}

          {/* Description */}
          <div
            className="mt-10 text-paragraphs-mobile text-bark/80 leading-relaxed [&_p]:mb-4"
            dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
          />

          {/* Tags */}
          {product.tags.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[11px] uppercase tracking-[-0.06em] text-bark/50 border border-bark/15 px-2.5 py-1"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
