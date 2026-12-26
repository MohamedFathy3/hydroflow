"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { orderStatuses, type PortalOrder, type PortalState } from "@/lib/portal/contracts";
import { orderService } from "@/lib/portal/services";

export function OrdersPanel({ state, refresh, companyOnly = false }: { state: PortalState; refresh: () => void; companyOnly?: boolean }) {
  const [search, setSearch] = useState("");
  const companyProductNames = useMemo(() => new Set(state.products.filter((product) => product.companyId === "company-promax").map((product) => product.title)), [state.products]);
  const orders = state.orders.filter((order) => !companyOnly || order.items.some((item) => companyProductNames.has(item.title)))
    .filter((order) => `${order.id} ${order.customerName}`.toLowerCase().includes(search.toLowerCase()));
  const updateStatus = (id: string, status: PortalOrder["status"]) => { orderService.updateStatus(id, status); refresh(); };
  return <div className="portal-page"><div className="portal-heading"><div><span className="portal-eyebrow">إدارة دورة البيع</span><h2>{companyOnly ? "طلبات منتجاتك" : "كل الطلبات"}</h2><p>تابع الطلب من الاستلام حتى التسليم، وحدّث حالته ليظهر للعميل.</p></div><label className="p-search"><Search size={15} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="ابحث برقم الطلب أو العميل" /></label></div>
    <section className="p-card"><div className="p-table-wrap"><table className="p-table"><thead><tr><th>رقم الطلب</th><th>العميل</th><th>المنتجات</th><th>تاريخ الطلب</th><th>الإجمالي</th><th>الحالة</th></tr></thead><tbody>{orders.map((order) => <tr key={order.id}><td><b className="p-primary-text">{order.id}</b></td><td><b className="p-primary-text">{order.customerName}</b><small className="p-sub-text">{state.customers.find((c) => c.id === order.customerId)?.phone ?? "عميل جديد"}</small></td><td>{order.items.length} منتج</td><td>{order.date}</td><td>{order.total.toLocaleString("ar-EG")} ج.م.</td><td><select aria-label={`تحديث حالة ${order.id}`} value={order.status} onChange={(e) => updateStatus(order.id, e.target.value as PortalOrder["status"])}>{orderStatuses.map((status) => <option key={status}>{status}</option>)}</select></td></tr>)}</tbody></table>{!orders.length && <div className="p-empty">لا توجد طلبات مطابقة.</div>}</div></section>
  </div>;
}
