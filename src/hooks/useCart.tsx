// src/hooks/useCart.tsx
// Shared cart state via React Context so every component reads the same cart.

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';

export interface CartItem {
  id: string;
  name: string;
  priceUsd: number;
  qty: number;
  imageUrl?: string;
  condition?: string;
  /** Selected colour/variant label */
  variant?: string;
  /** Selected colour hex for the swatch */
  variantHex?: string;
  /** Unique line key so the same product in two colours stays separate */
  lineKey: string;
}

const STORAGE_KEY = 'jdu-cart-v2';

/**
 * Read the persisted cart. Runs synchronously during the first render so the
 * cart survives a page reload (an effect-based load would be overwritten by
 * the save effect before it ever ran).
 */
function loadInitialCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((i: Partial<CartItem>): CartItem => ({
      id: i.id ?? 'unknown',
      name: i.name ?? 'Product',
      priceUsd: i.priceUsd ?? 0,
      qty: i.qty ?? 1,
      imageUrl: i.imageUrl,
      condition: i.condition,
      variant: i.variant,
      variantHex: i.variantHex,
      lineKey: i.lineKey ?? `${i.id ?? 'unknown'}-default`,
    }));
  } catch {
    return [];
  }
}

interface CartContextValue {
  cartItems: CartItem[];
  addItem: (product: Omit<CartItem, 'qty' | 'lineKey'>) => void;
  removeItem: (lineKey: string) => void;
  updateQty: (lineKey: string, delta: number) => void;
  clearCart: () => void;
  totalUsd: number;
  count: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  // Load the cart synchronously on first render so a page reload never loses it
  const [cartItems, setCartItems] = useState<CartItem[]>(loadInitialCart);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  const addItem = useCallback((product: Omit<CartItem, 'qty' | 'lineKey'>) => {
    const lineKey = `${product.id}::${product.variant ?? 'default'}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.lineKey === lineKey);
      if (existing) {
        return prev.map((item) =>
          item.lineKey === lineKey ? { ...item, qty: item.qty + 1 } : item,
        );
      }
      return [...prev, { ...product, lineKey, qty: 1 }];
    });
  }, []);

  const removeItem = useCallback((lineKey: string) => {
    setCartItems((prev) => prev.filter((item) => item.lineKey !== lineKey));
  }, []);

  const updateQty = useCallback((lineKey: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.lineKey === lineKey ? { ...item, qty: Math.max(0, item.qty + delta) } : item))
        .filter((item) => item.qty > 0),
    );
  }, []);

  const clearCart = useCallback(() => setCartItems([]), []);

  const totalUsd = cartItems.reduce((s, i) => s + i.priceUsd * i.qty, 0);
  const count = cartItems.reduce((s, i) => s + i.qty, 0);

  return (
    <CartContext.Provider
      value={{ cartItems, addItem, removeItem, updateQty, clearCart, totalUsd, count }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
