"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { CANCELLED, orderStatuses, type Order, type OrderStatus } from "@/features/orders/order.schema";
import type { ManagedOrderService } from "@/features/orders/order.service";
import { errorMessage } from "@/features/shared/api/api-error";
import { currency } from "@/features/shared/format";
import { useRemote } from "@/features/shared/hooks/use-remote";
import { useSearch } from "@/features/shared/hooks/use-search";
import { Pager } from "./Pager";

export function OrdersPanel({ service, title }: { service: ManagedOrderService; title: string }) {
  const search = useSearch();
  const { data, error, loading, refresh } = useRemote(() => service.list({ q: search.q, page: search.page }), [service, search.q, search.page]);
  const [failure, setFailure] = useState("");
  const orders = data?.items ?? [];
  const updateStatus = async (order: Order, status: OrderStatus) => {
    if (status === CANCELLED && !window.confirm(`إلغاء الطلب ${order.number}؟ الكمية سترجع للمخزون ولا يمكن فتح الطلب مرة أخرى.`)) return;
    try { await service.changeStatus(order.id, status); setFailure(""); }
    catch (cause) { setFailure(errorMessage(cause)); }
    await refresh();
  };
  return <div className="portal-page"><div className="portal-heading"><div><span className="portal-eyebrow">إدارة دورة البيع</span><h2>{title}</h2><p>تابع الطلب من الاستلام حتى التسليم، وحدّث حالته ليظهر للعميل.</p></div><label className="p-search"><Search size={15} /><input value={search.text} onChange={(e) => search.setText(e.target.value)} placeholder="ابحث برقم الطلب أو العميل" /></label></div>
    {failure && <div className="p-alert" role="alert">{failure}</div>}
    <section className="p-card"><div className="p-table-wrap"><table className="p-table"><thead><tr><th>رقم الطلب</th><th>العميل</th><th>المنتجات</th><th>تاريخ الطلب</th><th>الإجمالي</th><th>الحالة</th></tr></thead><tbody>{orders.map((order) => <tr key={order.id}><td><b className="p-primary-text">{order.number}</b></td><td><b className="p-primary-text">{order.customerName}</b><small className="p-sub-text">{order.customerPhone}</small><small className="p-sub-text">{[order.customerCity, order.customerAddress].filter(Boolean).join("، ")}</small>{order.notes && <small className="p-sub-text">ملاحظة: {order.notes}</small>}</td><td>{order.items.map((item) => <small className="p-sub-text" key={item.productId}>{item.title} × {item.quantity}</small>)}</td><td>{order.date}</td><td>{currency(order.total)}</td><td><select aria-label={`تحديث حالة ${order.number}`} value={order.status} disabled={!order.canChangeStatus || order.status === CANCELLED} title={order.canChangeStatus ? undefined : "الطلب فيه منتجات شركات أخرى، والإدارة هي التي تغيّر حالته"} onChange={(e) => updateStatus(order, e.target.value as OrderStatus)}>{orderStatuses.map((status) => <option key={status}>{status}</option>)}</select></td></tr>)}</tbody></table>{!orders.length && <div className="p-empty">{error || (loading ? "جارٍ التحميل…" : "لا توجد طلبات مطابقة.")}</div>}</div><Pager page={search.page} lastPage={data?.lastPage ?? 1} onChange={search.setPage} /></section>
  </div>;
}
