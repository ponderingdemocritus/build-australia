import type { ShopifyProduct } from '@/lib/shopify/types';
import { formatPrice } from '@/lib/shopify/helpers';

interface Props {
  product: ShopifyProduct;
  className?: string;
}

export function ShopProductCard({ product, className = '' }: Props) {
  const price = product.priceRange.minVariantPrice;
  const image = product.featuredImage;

  return (
    <a
      href={`/store/product/${product.handle}`}
      data-testid="shop-product-card"
      className={`group block border-[0.5px] rounded-[6px] overflow-hidden bg-mist border-bark transition-colors duration-300 ${className}`}
    >
      <div className="aspect-square overflow-hidden bg-sand/30">
        {image ? (
          <img
            src={image.url}
            alt={image.altText || product.title}
            width={image.width}
            height={image.height}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div
            role="img"
            aria-label={`${product.title} image unavailable`}
            className="flex h-full w-full items-center justify-center px-6 text-center font-mono text-accents uppercase text-bark/50"
          >
            No image
          </div>
        )}
      </div>
      <div className="pl-10 py-10 bg-sand">
        <h3 className="font-mono text-accents uppercase text-bark tracking-[-0.06em]">
          {product.title}
        </h3>
        <div className="mt-2 flex items-center gap-2">
          <span className="font-mono text-accents text-bark/60">
            {formatPrice(price)}
          </span>
          {!product.availableForSale && (
            <span className="inline-flex items-center border border-clay/30 px-2 py-0.5 font-mono text-[9px] uppercase leading-none tracking-[-0.06em] text-clay">
              Sold out
            </span>
          )}
        </div>
      </div>
    </a>
  );
}
