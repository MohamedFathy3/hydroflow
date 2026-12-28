"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { MAX_CART_ITEMS, type CartItem } from "@/features/cart/cart.schema";
import { cartStorage } from "@/features/cart/cart.storage";
import type { Product } from "@/features/catalog/catalog.schema";

type CartValue = {
  items: CartItem[];
  count: number;
  add: (product: Product, quantity?: number) => void;
  remove: (productId: number) => void;
  setQuantity: (productId: number, quantity: number) => void;
  clear: () => void;
};
const CartContext = createContext<CartValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  useEffect(() => { setItems(cartStorage.read()); }, []);

  // بنقرا الكوكي قبل كل تعديل علشان لو الموقع مفتوح في أكتر من تاب
  const change = useCallback((edit: (items: CartItem[]) => CartItem[]) => {
    const next = edit(cartStorage.read());
    cartStorage.write(next);
    setItems(next);
  }, []);

  const value = useMemo<CartValue>(() => ({
    items,
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    add: (product, quantity = 1) => change((current) => {
      const found = current.find((item) => item.productId === product.id);
      const total = Math.min(product.stock, (found?.quantity ?? 0) + Math.max(1, Math.floor(quantity)));
      if (found) return current.map((item) => item === found ? { ...item, quantity: total } : item);
      return total < 1 || current.length >= MAX_CART_ITEMS ? current : [...current, { productId: product.id, quantity: total }];
    }),
    remove: (productId) => change((current) => current.filter((item) => item.productId !== productId)),
    setQuantity: (productId, quantity) => change((current) => current.map((item) => item.productId === productId ? { ...item, quantity: Math.max(1, quantity) } : item)),
    clear: () => change(() => []),
  }), [items, change]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
