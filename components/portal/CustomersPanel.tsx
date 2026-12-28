"use client";

import { Search, Users } from "lucide-react";
import type { CustomerService } from "@/features/customers/customer.service";
import { count, currency } from "@/features/shared/format";
import { useRemote } from "@/features/shared/hooks/use-remote";
import { useSearch } from "@/features/shared/hooks/use-search";
import { Pager } from "./Pager";

export function CustomersPanel({ service, companyOnly = false }: { service: CustomerService; companyOnly?: boolean }) {
  const search = useSearch();
  const { data, error, loading } = useRemote(() => service.list({ q: search.q, page: search.page }), [service, search.q, search.page]);
  const rows = data?.items ?? [];
  return <div className="portal-page"><div className="portal-heading"><div><span className="portal-eyebrow">علاقات العملاء</span><h2>{companyOnly ? "العملاء المهتمون بمنتجاتك" : "قاعدة العملاء"}</h2><p>{companyOnly ? "تابع العملاء الذين طلبوا منتجات شركتك وبيانات تواصلهم." : "نظرة على حسابات العملاء والطلبات المسجلة."}</p></div><label className="p-search"><Search size={15} /><input value={search.text} onChange={(e) => search.setText(e.target.value)} placeholder="الاسم أو البريد أو الهاتف" /></label></div>
    <div className="p-grid p-metrics"><article className="p-card p-metric"><div className="p-metric-top"><span>عدد العملاء</span><span className="p-metric-icon"><Users size={17} /></span></div><div className="p-metric-value">{count(data?.total ?? 0)}</div><span className="p-metric-note neutral">حساب عميل</span></article><article className="p-card p-metric"><div className="p-metric-top"><span>عملاء لديهم طلبات</span><span className="p-metric-icon"><Users size={17} /></span></div><div className="p-metric-value">{count(data?.withOrders ?? 0)}</div><span className="p-metric-note neutral">تفاعل فعلي</span></article></div>
    <section className="p-card"><div className="p-table-wrap"><table className="p-table"><thead><tr><th>العميل</th><th>الهاتف</th><th>المدينة</th><th>تاريخ الانضمام</th><th>الطلبات</th><th>إجمالي المشتريات</th></tr></thead><tbody>{rows.map((customer) => <tr key={customer.id}><td><b className="p-primary-text">{customer.name}</b><small className="p-sub-text">{customer.email}</small></td><td><a href={`tel:${customer.phone}`} className="p-link">{customer.phone}</a></td><td>{customer.city}</td><td>{customer.joinedAt}</td><td>{count(customer.ordersCount)}</td><td>{currency(customer.purchasesTotal)}</td></tr>)}</tbody></table>{!rows.length && <div className="p-empty">{error || (loading ? "جارٍ التحميل…" : search.q ? "لا يوجد عملاء مطابقون." : "سيظهر العملاء هنا.")}</div>}</div><Pager page={search.page} lastPage={data?.lastPage ?? 1} onChange={search.setPage} /></section>
  </div>;
}
