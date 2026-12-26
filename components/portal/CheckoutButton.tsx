"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { useCart } from "@/components/cart-context";
import { products } from "@/lib/products";
import { portalRepository } from "@/lib/portal/repository";
import { orderService } from "@/lib/portal/services";

export function CheckoutButton() {
  const router = useRouter();
  const { items, clear } = useCart();
  const [error, setError] = useState("");
  const checkout = () => {
    if (!items.length) return;
    const state = portalRepository.read();
    const customerId = portalRepository.getSessionId() ?? "customer-demo";
    const customer = state.customers.find((item) => item.id === customerId) ?? state.customers[0];
    try {
      const order = orderService.place({ customerId, customerName: customer.name, total: items.reduce((sum, item) => sum + (products.find((p) => p.slug === item.slug)?.price ?? 2000) * item.quantity, 0), items: items.map((item) => ({ productId: item.slug, title: item.name, quantity: item.quantity, price: products.find((p) => p.slug === item.slug)?.price ?? 2000 })) });
      clear(); router.push(`/orders?placed=${encodeURIComponent(order.id)}`);
    } catch { setError("تعذر إنشاء الطلب. حاول مرة أخرى."); }
  };
  return <><button className="button button-primary cart-checkout-button" type="button" onClick={checkout} disabled={!items.length}>تأكيد الطلب تجريبيًا <ArrowLeft size={17} /></button>{error && <p className="p-error">{error}</p>}<p className="cart-payment-note"><LockKeyhole size={12} /> واجهة تجريبية؛ لن يتم تحصيل أي مبلغ.</p></>;
}
