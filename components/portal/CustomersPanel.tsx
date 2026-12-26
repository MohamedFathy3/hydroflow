import { Users } from "lucide-react";
import type { PortalState } from "@/lib/portal/contracts";

export function CustomersPanel({ state, companyOnly = false }: { state: PortalState; companyOnly?: boolean }) {
  const companyProductNames = new Set(state.products.filter((product) => product.companyId === "company-promax").map((product) => product.title));
  const rows = state.customers.map((customer) => {
    const orders = state.orders.filter((order) => order.customerId === customer.id && (!companyOnly || order.items.some((item) => companyProductNames.has(item.title))));
    return { ...customer, orders };
  }).filter((customer) => !companyOnly || customer.orders.length);
  return <div className="portal-page"><div className="portal-heading"><div><span className="portal-eyebrow">علاقات العملاء</span><h2>{companyOnly ? "العملاء المهتمون بمنتجاتك" : "قاعدة العملاء"}</h2><p>{companyOnly ? "تابع العملاء الذين طلبوا منتجات شركتك وبيانات تواصلهم." : "نظرة على حسابات العملاء والطلبات المسجلة."}</p></div></div>
    <div className="p-grid p-metrics"><article className="p-card p-metric"><div className="p-metric-top"><span>عدد العملاء</span><span className="p-metric-icon"><Users size={17} /></span></div><div className="p-metric-value">{rows.length.toLocaleString("ar-EG")}</div><span className="p-metric-note neutral">حساب عميل</span></article><article className="p-card p-metric"><div className="p-metric-top"><span>عملاء لديهم طلبات</span><span className="p-metric-icon"><Users size={17} /></span></div><div className="p-metric-value">{rows.filter((row) => row.orders.length).length.toLocaleString("ar-EG")}</div><span className="p-metric-note neutral">تفاعل فعلي</span></article></div>
    <section className="p-card"><div className="p-table-wrap"><table className="p-table"><thead><tr><th>العميل</th><th>الهاتف</th><th>المدينة</th><th>تاريخ الانضمام</th><th>الطلبات</th><th>إجمالي المشتريات</th></tr></thead><tbody>{rows.map((customer) => <tr key={customer.id}><td><b className="p-primary-text">{customer.name}</b><small className="p-sub-text">{customer.email}</small></td><td><a href={`tel:${customer.phone}`} className="p-link">{customer.phone}</a></td><td>{customer.city}</td><td>{customer.joinedAt}</td><td>{customer.orders.length}</td><td>{customer.orders.reduce((sum, order) => sum + order.total, 0).toLocaleString("ar-EG")} ج.م.</td></tr>)}</tbody></table>{!rows.length && <div className="p-empty">سيظهر العملاء هنا عند اهتمامهم بمنتجاتك.</div>}</div></section>
  </div>;
}
