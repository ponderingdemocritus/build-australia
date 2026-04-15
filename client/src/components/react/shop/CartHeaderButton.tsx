import { useState } from 'react';
import { CartDrawer } from './CartDrawer';
import { useShopCart } from './cart-store';

export function CartHeaderButton() {
  const [open, setOpen] = useState(false);
  const { cart, loading } = useShopCart();
  const count = cart?.totalQuantity ?? 0;

  return (
    <>
      <button
        type="button"
        aria-label={`Open cart${count > 0 ? `, ${count} items` : ''}`}
        onClick={() => setOpen(true)}
        className="relative flex h-[38px] min-w-[38px] items-center justify-center border border-current px-3 font-mono text-[12px] uppercase leading-none tracking-[-0.06em] transition-opacity hover:opacity-75"
      >
        Cart
        <span className="ml-2" aria-live="polite">
          {loading ? '-' : count}
        </span>
      </button>
      <CartDrawer open={open} onClose={() => setOpen(false)} />
    </>
  );
}
