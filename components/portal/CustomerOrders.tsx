"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Box, Check, PackageCheck, Search, Truck } from "lucide-react";
import { orderStatuses, type OrderStatus } from "@/features/orders/order.schema";
import { customerOrders } from "@/features/orders/order.service";
import { ApiError } from "@/features/shared/api/api-error";
import { currency } from "@/features/shared/format";
import { useRemote } from "@/features/shared/hooks/use-remote";
import { Pager } from "./Pager";

const progress = ["جديد", "قيد التجهيز", "تم الشحن", "مكتمل"];
export function CustomerOrders() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<OrderStatus | "الكل">("الكل");
  const [page, setPage] = useState(1);
  const [active, setActive] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const { data, error, loading } = useRemote(async () => {
    try {
      return await customerOrders.list({ status: filter === "الكل" ? undefined : filter, page, perPage: 60 });
    } catch (cause) {
      if (cause instanceof ApiError && cause.unauthorized) router.replace("/login/?next=/orders/");
      throw cause;
    }
  }, [filter, page]);
  useEffect(() => {
    const placed = new URLSearchParams(window.location.search).get("placed");
    if (placed && /^PX-\d+$/.test(placed)) { setActive(placed); setNotice(`تم استلام طلبك ${placed} بنجاح، وسنتواصل معك لتأكيد التفاصيل.`); }
  }, []);
  const visible = useMemo(() => (data?.items ?? []).filter((order) => `${order.number} ${order.items.map((item) => item.title).join(" ")}`.toLowerCase().includes(query.trim().toLowerCase())), [data, query]);
  return <main className="customer-page"><div className="customer-heading"><div><span className="portal-eyebrow">سجل المشتريات</span><h1>طلباتي</h1><p>راجع تفاصيل مشترياتك وتابع تقدم تجهيز وشحن الطلبات.</p></div><Link className="p-btn" href="/products/">متابعة التسوق <ArrowLeft size={14} /></Link></div>
    {notice && <div className="order-success"><span><Check size={17} /></span><div><b>تم إنشاء الطلب</b><p>{notice}</p></div><button onClick={() => setNotice("")}>إغلاق</button></div>}
    <div className="orders-tools"><label className="p-search"><Search size={15} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="ابحث برقم الطلب أو اسم المنتج" /></label><div className="p-tabs">{(["الكل", ...orderStatuses] as const).map((item) => <button key={item} className={`p-tab ${filter === item ? "selected" : ""}`} onClick={() => { setFilter(item); setPage(1); }}>{item}</button>)}</div></div>
    <section className="customer-order-list">{visible.map((order) => <article className="customer-card order-card" key={order.id}><button className="order-card-top" onClick={() => setActive(active === order.number ? null : order.number)}><span className="order-box-icon"><Box size={19} /></span><span className="order-id"><b>طلب {order.number}</b><small>تاريخ الطلب: {order.date}</small></span><span className={`p-badge ${order.status === "جديد" ? "info" : order.status === "قيد التجهيز" ? "warn" : ""}`}>{order.status}</span><strong>{currency(order.total)}</strong><ArrowLeft className={active === order.number ? "order-turned" : ""} size={16} /></button>
      {active === order.number && <div className="order-details"><div className="order-timeline">{order.status === "ملغي" ? <span className="p-badge muted">تم إلغاء الطلب</span> : progress.map((step, index) => { const current = progress.indexOf(order.status); return <div className={`timeline-step ${index <= current ? "done" : ""}`} key={step}><i>{index <= current ? <Check size={11} /> : index + 1}</i><span>{step}</span>{index < progress.length - 1 && <b />}</div>; })}</div>
        <div className="order-items"><h3><Truck size={15} /> تفاصيل المنتجات</h3>{order.items.map((item) => <div className="order-item" key={item.productId}><span>{item.title}<small>الكمية: {item.quantity}</small></span><b>{currency(item.quantity * item.price)}</b></div>)}</div>{order.customerAddress && <p className="order-note">عنوان التوصيل: {order.customerAddress}</p>}<p className="order-note">سيتم تأكيد موعد التسليم وتكلفة الشحن عبر الهاتف قبل التنفيذ.</p></div>}</article>)}{!visible.length && <div className="customer-card p-empty"><PackageCheck size={25} /><p>{error || (loading ? "جارٍ التحميل…" : "لا توجد طلبات في هذا التصنيف.")}</p><Link href="/products/" className="p-link">تصفح المنتجات</Link></div>}</section>
    <Pager page={page} lastPage={data?.lastPage ?? 1} onChange={setPage} />
    <div className="orders-footnote">حالة الطلبات: {orderStatuses.join(" ← ")}.</div>
  </main>;
}
