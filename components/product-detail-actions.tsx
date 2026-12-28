"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, Check, Minus, Plus, ShoppingCart } from "lucide-react";
import type { Product } from "@/features/catalog/catalog.schema";
import { useCart } from "@/components/cart-context";

export function ProductDetailActions({ product }: { product: Product }) {
  const { add } = useCart();
  const router = useRouter();
  const [added, setAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const buyNow = () => {
    add(product, quantity);
    router.push("/cart/");
  };
  return (
    <div className="detail-actions">
      <div className="detail-quantity" role="group" aria-label="اختيار الكمية">
        <button type="button" onClick={() => setQuantity((current) => Math.max(1, current - 1))} disabled={quantity <= 1} aria-label="تقليل الكمية"><Minus size={15} /></button>
        <output aria-live="polite">{quantity}</output>
        <button type="button" onClick={() => setQuantity((current) => current + 1)} disabled={quantity >= product.stock} aria-label="زيادة الكمية"><Plus size={15} /></button>
      </div>
      <button className="button button-primary" disabled={product.stock < 1} onClick={() => { add(product, quantity); setAdded(true); }}>
        {added ? <><Check size={17} /> تمت الإضافة إلى عربة التسوق</> : <><ShoppingCart size={18} /> أضف إلى عربة التسوق</>}
      </button>
      <button type="button" disabled={product.stock < 1} onClick={buyNow} className="button button-outline">اشتري الآن <ArrowLeft size={17} /></button>
    </div>
  );
}
