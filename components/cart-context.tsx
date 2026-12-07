"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Product } from "@/lib/products";

type CartItem = { slug: string; name: string; category: Product["category"]; quantity: number };
type CartValue = {
  items: CartItem[];
  count: number;
  add: (product: Product, quantity?: number) => void;
  remove: (slug: string) => void;
  setQuantity: (slug: string, quantity: number) => void;
  clear: () => void;
};
const CartContext = createContext<CartValue | null>(null);
const STORAGE_KEY = "fluidstore-cart-v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setItems(JSON.parse(saved) as CartItem[]);
    } catch { /* تجاهل التخزين المحلي التالف */ }
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, ready]);
  const value = useMemo<CartValue>(() => ({
    items,
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    add: (product, quantity = 1) => setItems((current) => {
      const amount = Math.max(1, Math.floor(quantity));
      const found = current.find((item) => item.slug === product.slug);
      return found
        ? current.map((item) => item.slug === product.slug ? { ...item, quantity: item.quantity + amount } : item)
        : [...current, { slug: product.slug, name: product.name, category: product.category, quantity: amount }];
    }),
    remove: (slug) => setItems((current) => current.filter((item) => item.slug !== slug)),
    setQuantity: (slug, quantity) => setItems((current) => current.map((item) => item.slug === slug ? { ...item, quantity: Math.max(1, quantity) } : item)),
    clear: () => setItems([]),
  }), [items]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
