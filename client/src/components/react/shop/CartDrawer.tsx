import { useEffect, useRef, useState } from 'react';
import { formatPrice } from '@/lib/shopify/helpers';
import { useShopCart } from './cart-store';
import { CartLineItem } from './CartLineItem';

const CART_DRAWER_TRANSITION_MS = 300;

interface Props {
  open: boolean;
  onClose: () => void;
  onCheckoutRedirect?: (url: string) => void;
}

export function CartDrawer({
  open,
  onClose,
  onCheckoutRedirect = (url) => window.location.assign(url),
}: Props) {
  const { cart, loading, mutating, error, updateLine, removeLine, checkout } = useShopCart();
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [rendered, setRendered] = useState(open);
  const [visible, setVisible] = useState(open);
  const closeTimerRef = useRef<number | null>(null);
  const openFrameRefs = useRef<number[]>([]);

  const cancelOpenFrames = () => {
    openFrameRefs.current.forEach((frame) => window.cancelAnimationFrame(frame));
    openFrameRefs.current = [];
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
      cancelOpenFrames();
    };
  }, []);

  useEffect(() => {
    cancelOpenFrames();

    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    if (open) {
      setRendered(true);
      if (!rendered) {
        setVisible(false);
        const firstFrame = window.requestAnimationFrame(() => {
          const secondFrame = window.requestAnimationFrame(() => {
            setVisible(true);
            openFrameRefs.current = [];
          });
          openFrameRefs.current = [secondFrame];
        });
        openFrameRefs.current = [firstFrame];
        return cancelOpenFrames;
      }

      setVisible(true);
      return undefined;
    }

    setVisible(false);
    closeTimerRef.current = window.setTimeout(() => {
      setRendered(false);
      closeTimerRef.current = null;
    }, CART_DRAWER_TRANSITION_MS);

    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    };
  }, [open]);

  const requestClose = () => {
    if (closeTimerRef.current !== null) return;

    setVisible(false);
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      onClose();
    }, CART_DRAWER_TRANSITION_MS);
  };

  if (!rendered) return null;

  const lines = cart?.lines ?? [];
  const isBusy = loading || mutating || checkoutLoading;

  const handleCheckout = async () => {
    if (!cart || lines.length === 0 || isBusy) return;

    setCheckoutLoading(true);
    setCheckoutError(null);
    try {
      const checkoutUrl = await checkout();
      onCheckoutRedirect(checkoutUrl);
    } catch (err) {
      setCheckoutError(err instanceof Error ? err.message : 'Unable to open checkout.');
      setCheckoutLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <button
        type="button"
        aria-label="Close cart"
        onClick={requestClose}
        className={`absolute inset-0 h-full w-full bg-black/30 transition-opacity duration-300 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col bg-mist shadow-xl transition-all duration-300 ease-out ${
          visible ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
        }`}
      >
        <div className="flex items-center justify-between border-b border-bark/20 px-5 py-5">
          <h2 className="text-paragraphs">Cart</h2>
          <button
            type="button"
            aria-label="Close cart"
            onClick={requestClose}
            className="h-10 w-10 font-mono text-xl"
          >
            x
          </button>
        </div>

        {(error || checkoutError) && (
          <div className="mx-5 mt-5 border border-clay/40 bg-clay/10 px-4 py-3 font-mono text-[11px] uppercase text-clay">
            {error || checkoutError}
          </div>
        )}

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-5 text-center">
            <p className="text-paragraphs">Your cart is empty</p>
            <a
              href="/store"
              className="mt-5 bg-bark px-5 py-3 font-mono text-accents uppercase text-mist"
            >
              Shop merchandise
            </a>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-5">
              {lines.map((line) => (
                <CartLineItem
                  key={line.id}
                  line={line}
                  disabled={isBusy}
                  onUpdateQuantity={(lineId, quantity) => {
                    void Promise.resolve(updateLine(lineId, quantity)).catch(() => undefined);
                  }}
                  onRemove={(lineId) => {
                    void Promise.resolve(removeLine(lineId)).catch(() => undefined);
                  }}
                />
              ))}
            </ul>

            <div className="border-t border-bark/20 p-5">
              <div className="mb-5 flex items-center justify-between font-mono text-accents uppercase">
                <span>Subtotal</span>
                <span>{cart ? formatPrice(cart.cost.subtotalAmount) : '$0.00'}</span>
              </div>
              <button
                type="button"
                onClick={handleCheckout}
                disabled={!cart || lines.length === 0 || isBusy}
                className="w-full bg-bark px-5 py-3 font-mono text-accents uppercase text-mist disabled:cursor-not-allowed disabled:opacity-50"
              >
                {checkoutLoading ? 'Opening checkout...' : 'Checkout'}
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
