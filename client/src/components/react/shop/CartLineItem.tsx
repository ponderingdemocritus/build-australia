import type { ShopifyCartLine } from '@/lib/shopify/types';
import { formatPrice } from '@/lib/shopify/helpers';

interface Props {
  line: ShopifyCartLine;
  disabled?: boolean;
  onUpdateQuantity: (lineId: string, quantity: number) => void;
  onRemove: (lineId: string) => void;
}

export function CartLineItem({ line, disabled = false, onUpdateQuantity, onRemove }: Props) {
  const product = line.merchandise.product;
  const image = line.merchandise.image ?? product.featuredImage;
  const optionText = line.merchandise.selectedOptions
    .filter((option) => option.value !== 'Default Title')
    .map((option) => `${option.name}: ${option.value}`)
    .join(' / ');

  return (
    <li className="flex gap-4 border-b border-bark/10 py-5">
      <a
        href={`/store/product/${product.handle}`}
        className="h-20 w-20 shrink-0 overflow-hidden bg-sand"
        aria-label={product.title}
      >
        {image ? (
          <img
            src={image.url}
            alt={image.altText || product.title}
            width={image.width}
            height={image.height}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="flex h-full w-full items-center justify-center px-2 text-center font-mono text-[9px] uppercase text-bark/50">
            {product.title}
          </span>
        )}
      </a>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-4">
          <div>
            <a href={`/store/product/${product.handle}`} className="font-mono text-accents uppercase">
              {product.title}
            </a>
            {optionText && <p className="mt-1 font-mono text-[11px] uppercase text-bark/60">{optionText}</p>}
          </div>
          <p className="shrink-0 font-mono text-accents">{formatPrice(line.cost.totalAmount)}</p>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center border border-bark/30">
            <button
              type="button"
              aria-label={`Decrease ${product.title} quantity`}
              disabled={disabled || line.quantity <= 1}
              onClick={() => onUpdateQuantity(line.id, Math.max(1, line.quantity - 1))}
              className="h-8 w-8 disabled:cursor-not-allowed disabled:opacity-30"
            >
              -
            </button>
            <span className="w-9 text-center font-mono text-accents">{line.quantity}</span>
            <button
              type="button"
              aria-label={`Increase ${product.title} quantity`}
              disabled={disabled}
              onClick={() => onUpdateQuantity(line.id, line.quantity + 1)}
              className="h-8 w-8 disabled:cursor-not-allowed disabled:opacity-30"
            >
              +
            </button>
          </div>
          <button
            type="button"
            aria-label={`Remove ${product.title}`}
            disabled={disabled}
            onClick={() => onRemove(line.id)}
            className="font-mono text-[11px] uppercase text-bark/60 underline-offset-4 hover:underline disabled:cursor-not-allowed disabled:opacity-30"
          >
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}
