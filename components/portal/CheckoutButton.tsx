"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { useCart } from "@/components/cart-context";
import { customerAuth } from "@/features/auth/auth.service";
import { customerOrders } from "@/features/orders/order.service";
import { ApiError, errorMessage } from "@/features/shared/api/api-error";

export function CheckoutButton({ ready }: { ready: boolean }) {
  const router = useRouter();
  const { items, clear } = useCart();
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    customerAuth.current().then((account) => setAddress((current) => current || account?.address || "")).catch(() => undefined);
  }, []);
  const checkout = async (event: FormEvent) => {
    event.preventDefault(); setBusy(true); setError("");
    try {
      const order = await customerOrders.place({ items, address, notes });
      clear(); router.push(`/orders/?placed=${encodeURIComponent(order.number)}`);
    } catch (cause) {
      if (cause instanceof ApiError && cause.unauthorized) { router.push("/login/?next=/cart/"); return; }
      setError(errorMessage(cause)); setBusy(false);
      router.refresh();
    }
  };
  return <form onSubmit={checkout}>
    <label className="p-field">عنوان التوصيل<textarea required minLength={5} maxLength={500} rows={2} value={address} onChange={(e) => setAddress(e.target.value)} placeholder="الشارع ورقم المبنى والمنطقة" /></label>
    <label className="p-field" style={{ margin: "10px 0" }}>ملاحظات (اختياري)<input maxLength={1000} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="مثال: الاتصال قبل التوصيل" /></label>
    <button className="button button-primary cart-checkout-button" disabled={busy || !items.length || !ready}>{busy ? "جارٍ إرسال الطلب…" : "تأكيد الطلب"} <ArrowLeft size={17} /></button>
    {!ready && <p className="p-error">عدّل الكميات أو احذف المنتجات غير المتاحة أولًا.</p>}{error && <p className="p-error" role="alert">{error}</p>}
    <p className="cart-payment-note"><LockKeyhole size={12} /> لا يتم تحصيل أي مبلغ الآن؛ سنتواصل معك لتأكيد الطلب.</p>
  </form>;
}
