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
      className={`group block border-[0.5px] rounded-[6px] overflow-hidden bg-mist border-bark transition-colors duration-300 ${className}`}
    >
      {image && (
        <div className="aspect-square overflow-hidden bg-sand/30">
          <img
            src={image.url}
            alt={image.altText || product.title}
            width={image.width}
            height={image.height}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </div>
      )}
      <div className="pl-10 py-10 bg-sand">
        <h3 className="font-mono text-accents uppercase text-bark tracking-[-0.06em]">
          {product.title}
        </h3>
        <div className="mt-2 flex items-center justify-between">
          <span className="font-mono text-accents text-bark/60">
            {formatPrice(price)}
          </span>
          {!product.availableForSale && (
            <span className="font-mono text-[11px] uppercase text-clay tracking-[-0.06em]">
              Sold out
            </span>
          )}
        </div>
      </div>
    </a>
  );
}
