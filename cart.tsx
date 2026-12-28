"use client";

// ---------------------------------------------------------------------------
// Cart state, persisted to localStorage. Provider mounts in app/layout.tsx.
// ---------------------------------------------------------------------------

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { getProduct, type Product } from "./products";
import { STORE } from "./config";

export interface CartItem {
  slug: string;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  detailed: { product: Product; quantity: number }[];
  subtotal: number;
  count: number;
  shipping: number;
  total: number;
  add: (slug: string, qty?: number) => void;
  remove: (slug: string) => void;
  setQuantity: (slug: string, qty: number) => void;
  clear: () => void;
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "savage-dealer-cart-v2";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      /* ignore corrupt storage */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const add = useCallback((slug: string, qty = 1) => {
    setItems((prev) => {
      const found = prev.find((i) => i.slug === slug);
      if (found) {
        const stock = getProduct(slug)?.stock ?? 99;
        return prev.map((i) =>
          i.slug === slug ? { ...i, quantity: Math.min(i.quantity + qty, stock) } : i
        );
      }
      return [...prev, { slug, quantity: qty }];
    });
    setIsOpen(true);
  }, []);

  const remove = useCallback((slug: string) => {
    setItems((prev) => prev.filter((i) => i.slug !== slug));
  }, []);

  const setQuantity = useCallback((slug: string, qty: number) => {
    const stock = getProduct(slug)?.stock ?? 99;
    if (qty <= 0) {
      setItems((prev) => prev.filter((i) => i.slug !== slug));
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.slug === slug ? { ...i, quantity: Math.min(qty, stock) } : i))
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const detailed = useMemo(
    () =>
      items
        .map((i) => ({ product: getProduct(i.slug), quantity: i.quantity }))
        .filter((i): i is { product: Product; quantity: number } => Boolean(i.product)),
    [items]
  );

  const subtotal = useMemo(
    () => detailed.reduce((s, i) => s + i.product.priceJpy * i.quantity, 0),
    [detailed]
  );

  const count = useMemo(() => items.reduce((s, i) => s + i.quantity, 0), [items]);

  const shipping = useMemo(() => {
    if (subtotal === 0) return 0;
    return subtotal >= STORE.freeShippingThresholdJpy ? 0 : STORE.shippingFlatJpy;
  }, [subtotal]);

  const value = useMemo(
    () => ({
      items,
      detailed,
      subtotal,
      count,
      shipping,
      total: subtotal + shipping,
      add,
      remove,
      setQuantity,
      clear,
      isOpen,
      open,
      close,
    }),
    [items, detailed, subtotal, count, shipping, add, remove, setQuantity, clear, isOpen, open, close]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
