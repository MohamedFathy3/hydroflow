import { ArrowDownLeft, ArrowUpLeft, BadgeCheck, Building2, ClipboardList, Package, Users } from "lucide-react";
import type { PortalState } from "@/lib/portal/contracts";

const currency = (value: number) => `${value.toLocaleString("ar-EG")} ج.م.`;
const months = ["يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];

export function DashboardOverview({ role, state, onNavigate }: { role: "admin" | "company"; state: PortalState; onNavigate: (tab: string) => void }) {
  const orders = role === "company" ? state.orders.filter((order) => order.items.some((item) => state.products.some((p) => p.title === item.title && p.companyId === "company-promax"))) : state.orders;
  const companyProducts = state.products.filter((product) => role === "admin" || product.companyId === "company-promax");
  const sales = orders.filter((order) => order.status !== "ملغي").reduce((sum, order) => sum + order.total, 0);
  const metrics = role === "admin" ? [
    { title: "إجمالي المبيعات", value: currency(sales), note: "+١٢٫٨٪ عن الشهر السابق", icon: ArrowUpLeft },
    { title: "الطلبات الواردة", value: orders.length.toLocaleString("ar-EG"), note: "طلبات تحتاج متابعة", icon: ClipboardList },
    { title: "الشركات المسجلة", value: state.companies.length.toLocaleString("ar-EG"), note: "شركة على المنصة", icon: Building2 },
    { title: "العملاء", value: state.customers.length.toLocaleString("ar-EG"), note: "حسابات العملاء", icon: Users },
  ] : [
    { title: "مبيعات هذا الشهر", value: currency(sales), note: "+٨٫٤٪ عن الشهر السابق", icon: ArrowUpLeft },
    { title: "الطلبات", value: orders.length.toLocaleString("ar-EG"), note: "٢ طلبات جديدة", icon: ClipboardList },
    { title: "منتجات نشطة", value: companyProducts.filter((p) => p.status === "منشور").length.toLocaleString("ar-EG"), note: "من أصل منتجاتك", icon: Package },
    { title: "عملاء مهتمون", value: new Set(orders.map((order) => order.customerId)).size.toLocaleString("ar-EG"), note: "تواصلوا بشأن منتجاتك", icon: Users },
  ];
  return <div className="portal-page"><div className="portal-heading"><div><span className="portal-eyebrow">مركز التحكم • {role === "admin" ? "نظرة تشغيلية" : "ملخص نشاط متجرك"}</span><h2>{role === "admin" ? "أهلاً بك، مدير المنصة" : "صباح الخير، PROMAX"}</h2><p>إليك أهم مؤشرات الأداء والنشاط خلال الفترة الحالية.</p></div><div className="portal-actions"><button className="p-btn" onClick={() => onNavigate("orders")}><ArrowDownLeft size={14} /> عرض الطلبات</button></div></div>
    <div className="p-hero"><div><span>سوق المكونات الصناعية</span><b>مساحة واحدة تربط المورد<br />بالعميل الصناعي</b><small>إدارة المنتجات والطلبات والشركات من واجهة واحدة.</small></div></div>
    <div className="p-grid p-metrics">{metrics.map(({ title, value, note, icon: Icon }) => <article className="p-card p-metric" key={title}><div className="p-metric-top"><span>{title}</span><span className="p-metric-icon"><Icon size={17} /></span></div><div className="p-metric-value">{value}</div><span className="p-metric-note">{note}</span></article>)}</div>
    <div className="p-split"><section className="p-card"><div className="p-section-title"><h3>حركة المبيعات</h3><span className="p-badge info">آخر ٦ أشهر</span></div><div className="p-chart" aria-label="رسم بياني للمبيعات الشهرية">{[42, 58, 48, 74, 65, 92].map((height, index) => <div className="p-bar-group" key={months[index]}><span className={`p-bar${index === 5 ? "" : " alt"}`} style={{ height: `${height}%` }} /><small>{months[index]}</small></div>)}</div></section>
      <section className="p-card"><div className="p-section-title"><h3>حالة المنصة</h3><BadgeCheck size={17} color="#2b9b76" /></div><div className="p-table"><div style={{ display: "flex", justifyContent: "space-between", padding: "12px 3px", borderBottom: "1px solid #f0f2f5", fontSize: 9 }}><span>منتجات تحتاج مراجعة</span><b>{state.products.filter((p) => p.status === "بانتظار المراجعة").length}</b></div><div style={{ display: "flex", justifyContent: "space-between", padding: "12px 3px", borderBottom: "1px solid #f0f2f5", fontSize: 9 }}><span>شركات قيد التفعيل</span><b>{state.companies.filter((c) => c.status === "قيد المراجعة").length}</b></div><div style={{ display: "flex", justifyContent: "space-between", padding: "12px 3px", fontSize: 9 }}><span>طلبات جديدة</span><b>{orders.filter((o) => o.status === "جديد").length}</b></div></div><button className="p-btn" style={{ width: "100%", marginTop: 12 }} onClick={() => onNavigate(role === "admin" ? "companies" : "products")}>{role === "admin" ? "مراجعة الشركات" : "إدارة منتجاتك"}</button></section></div>
    <section className="p-card"><div className="p-section-title"><h3>أحدث الطلبات</h3><button className="p-link" onClick={() => onNavigate("orders")}>كل الطلبات <ArrowUpLeft size={12} /></button></div><OrderTable rows={orders.slice(0, 4)} /></section>
  </div>;
}

export function OrderTable({ rows }: { rows: PortalState["orders"] }) {
  return <div className="p-table-wrap"><table className="p-table"><thead><tr><th>رقم الطلب</th><th>العميل</th><th>التاريخ</th><th>الحالة</th><th>الإجمالي</th></tr></thead><tbody>{rows.map((order) => <tr key={order.id}><td><b className="p-primary-text">{order.id}</b></td><td>{order.customerName}</td><td>{order.date}</td><td><span className={`p-badge ${order.status === "جديد" ? "info" : order.status === "قيد التجهيز" ? "warn" : ""}`}>{order.status}</span></td><td>{currency(order.total)}</td></tr>)}</tbody></table>{!rows.length && <div className="p-empty">لا توجد طلبات بعد.</div>}</div>;
}
