import { useEffect, useSyncExternalStore } from 'react';
import {
  addCartLines,
  createCart,
  getCart,
  getFreshCheckoutUrl,
  removeCartLines,
  updateCartLines,
} from '@/lib/shopify/cart';
import type { ShopifyCart } from '@/lib/shopify/types';

export const CART_STORAGE_KEY = 'build-australia:shopify-cart-id';
export const CART_CHANGED_EVENT = 'shop:cart-changed';

interface CartState {
  cart: ShopifyCart | null;
  loading: boolean;
  mutating: boolean;
  error: string | null;
}

const initialState: CartState = {
  cart: null,
  loading: false,
  mutating: false,
  error: null,
};

const canUseBrowserStorage = () => typeof window !== 'undefined' && 'localStorage' in window;

const getStoredCartId = () => {
  if (!canUseBrowserStorage()) return null;
  return window.localStorage.getItem(CART_STORAGE_KEY);
};

const persistCartId = (cartId: string) => {
  if (!canUseBrowserStorage()) return;
  window.localStorage.setItem(CART_STORAGE_KEY, cartId);
};

const clearStoredCartId = () => {
  if (!canUseBrowserStorage()) return;
  window.localStorage.removeItem(CART_STORAGE_KEY);
};

const dispatchCartChanged = () => {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(CART_CHANGED_EVENT));
};

const toErrorMessage = (error: unknown) =>
  error instanceof Error ? error.message : 'Unable to update cart.';

export function createCartController() {
  let state = { ...initialState };
  let pendingAdd: Promise<ShopifyCart> | null = null;
  const subscribers = new Set<() => void>();

  const setState = (next: Partial<CartState>) => {
    state = { ...state, ...next };
    subscribers.forEach((listener) => listener());
  };

  const setCart = (cart: ShopifyCart | null) => {
    if (cart) {
      persistCartId(cart.id);
    }
    setState({ cart, loading: false, mutating: false, error: null });
  };

  const subscribe = (listener: () => void) => {
    subscribers.add(listener);
    return () => subscribers.delete(listener);
  };

  const loadCart = async () => {
    const cartId = getStoredCartId();
    if (!cartId) {
      setState({ cart: null, loading: false, error: null });
      return null;
    }

    setState({ loading: true, error: null });

    try {
      const cart = await getCart(cartId);
      if (!cart) {
        clearStoredCartId();
        setCart(null);
        return null;
      }
      setCart(cart);
      return cart;
    } catch (error) {
      setState({ loading: false, error: toErrorMessage(error) });
      return state.cart;
    }
  };

  const addLine = async (merchandiseId: string, quantity: number) => {
    if (pendingAdd) return pendingAdd;

    pendingAdd = (async () => {
      setState({ mutating: true, error: null });
      try {
        const cartId = state.cart?.id ?? getStoredCartId();
        const lines = [{ merchandiseId, quantity }];
        const cart = cartId ? await addCartLines(cartId, lines) : await createCart({ lines });
        setCart(cart);
        dispatchCartChanged();
        return cart;
      } catch (error) {
        setState({ mutating: false, error: toErrorMessage(error) });
        throw error;
      } finally {
        pendingAdd = null;
      }
    })();

    return pendingAdd;
  };

  const updateLine = async (lineId: string, quantity: number) => {
    const cartId = state.cart?.id ?? getStoredCartId();
    if (!cartId) throw new Error('No cart is available.');

    setState({ mutating: true, error: null });
    try {
      const cart = await updateCartLines(cartId, [{ id: lineId, quantity }]);
      setCart(cart);
      dispatchCartChanged();
      return cart;
    } catch (error) {
      setState({ mutating: false, error: toErrorMessage(error) });
      throw error;
    }
  };

  const removeLine = async (lineId: string) => {
    const cartId = state.cart?.id ?? getStoredCartId();
    if (!cartId) throw new Error('No cart is available.');

    setState({ mutating: true, error: null });
    try {
      const cart = await removeCartLines(cartId, [lineId]);
      setCart(cart);
      dispatchCartChanged();
      return cart;
    } catch (error) {
      setState({ mutating: false, error: toErrorMessage(error) });
      throw error;
    }
  };

  const checkout = async () => {
    const cartId = state.cart?.id ?? getStoredCartId();
    if (!cartId) throw new Error('No cart is available.');
    return getFreshCheckoutUrl(cartId);
  };

  return {
    getSnapshot: () => state,
    subscribe,
    loadCart,
    addLine,
    updateLine,
    removeLine,
    checkout,
  };
}

const cartController = createCartController();

export function useShopCart() {
  const state = useSyncExternalStore(
    cartController.subscribe,
    cartController.getSnapshot,
    () => initialState,
  );

  useEffect(() => {
    void cartController.loadCart();

    const reloadCart = () => {
      void cartController.loadCart();
    };

    window.addEventListener(CART_CHANGED_EVENT, reloadCart);
    return () => window.removeEventListener(CART_CHANGED_EVENT, reloadCart);
  }, []);

  return {
    ...state,
    loadCart: cartController.loadCart,
    addLine: cartController.addLine,
    updateLine: cartController.updateLine,
    removeLine: cartController.removeLine,
    checkout: cartController.checkout,
  };
}
