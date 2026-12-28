import { ArrowDownLeft, ArrowUpLeft, BadgeCheck, Building2, ClipboardList, Package, Users } from "lucide-react";
import type { AdminOverview, CompanyOverview, Overview } from "@/features/dashboard/dashboard.schema";
import type { Order } from "@/features/orders/order.schema";
import { count, currency, monthName } from "@/features/shared/format";

type Props = { name: string; error: string; onNavigate: (tab: string) => void } & (
  { role: "admin"; data: AdminOverview | null } | { role: "company"; data: CompanyOverview | null }
);

const growthNote = ({ monthGrowth }: Overview) => monthGrowth === null
  ? "لا توجد مبيعات في الشهر السابق للمقارنة"
  : `${monthGrowth >= 0 ? "+" : ""}${monthGrowth.toLocaleString("ar-EG")}٪ عن الشهر السابق`;

const adminMetrics = (data: AdminOverview) => [
  { title: "إجمالي المبيعات", value: currency(data.salesTotal), note: growthNote(data), icon: ArrowUpLeft },
  { title: "الطلبات الواردة", value: count(data.ordersCount), note: `${count(data.newOrdersCount)} طلبات جديدة`, icon: ClipboardList },
  { title: "الشركات المسجلة", value: count(data.companiesCount), note: "شركة على المنصة", icon: Building2 },
  { title: "العملاء", value: count(data.customersCount), note: "حسابات العملاء", icon: Users },
];

const companyMetrics = (data: CompanyOverview) => [
  { title: "مبيعات هذا الشهر", value: currency(data.monthSales), note: growthNote(data), icon: ArrowUpLeft },
  { title: "الطلبات", value: count(data.ordersCount), note: `${count(data.newOrdersCount)} طلبات جديدة`, icon: ClipboardList },
  { title: "منتجات نشطة", value: count(data.publishedProductsCount), note: `من أصل ${count(data.productsCount)}`, icon: Package },
  { title: "عملاء مهتمون", value: count(data.customersCount), note: "طلبوا منتجاتك", icon: Users },
];

export function DashboardOverview(props: Props) {
  const { role, name, data, error, onNavigate } = props;
  if (!data) return <div className="portal-page"><div className="p-card p-empty" role="status">{error || "جارٍ التحميل…"}</div></div>;
  const metrics = props.role === "admin" ? adminMetrics(props.data!) : companyMetrics(props.data!);
  const highest = Math.max(...data.salesByMonth.map((month) => month.total), 1);
  return <div className="portal-page"><div className="portal-heading"><div><span className="portal-eyebrow">مركز التحكم • {role === "admin" ? "نظرة تشغيلية" : "ملخص نشاط متجرك"}</span><h2>أهلاً بك، {name}</h2><p>إليك أهم مؤشرات الأداء والنشاط خلال الفترة الحالية.</p></div><div className="portal-actions"><button className="p-btn" onClick={() => onNavigate("orders")}><ArrowDownLeft size={14} /> عرض الطلبات</button></div></div>
    <div className="p-hero"><div><span>سوق المكونات الصناعية</span><b>مساحة واحدة تربط المورد<br />بالعميل الصناعي</b><small>إدارة المنتجات والطلبات والشركات من واجهة واحدة.</small></div></div>
    <div className="p-grid p-metrics">{metrics.map(({ title, value, note, icon: Icon }) => <article className="p-card p-metric" key={title}><div className="p-metric-top"><span>{title}</span><span className="p-metric-icon"><Icon size={17} /></span></div><div className="p-metric-value">{value}</div><span className="p-metric-note">{note}</span></article>)}</div>
    <div className="p-split"><section className="p-card"><div className="p-section-title"><h3>حركة المبيعات</h3><span className="p-badge info">آخر ٦ أشهر</span></div><div className="p-chart" aria-label="رسم بياني للمبيعات الشهرية">{data.salesByMonth.map(({ month, total }, index) => <div className="p-bar-group" key={month} title={currency(total)}><span className={`p-bar${index === data.salesByMonth.length - 1 ? "" : " alt"}`} style={{ height: `${Math.max(2, total / highest * 92)}%` }} /><small>{monthName(month)}</small></div>)}</div></section>
      <section className="p-card"><div className="p-section-title"><h3>حالة المنصة</h3><BadgeCheck size={17} color="#2b9b76" /></div><div className="p-table"><div style={{ display: "flex", justifyContent: "space-between", padding: "12px 3px", borderBottom: "1px solid #f0f2f5", fontSize: 9 }}><span>منتجات تحتاج مراجعة</span><b>{count(data.pendingProductsCount)}</b></div><div style={{ display: "flex", justifyContent: "space-between", padding: "12px 3px", borderBottom: "1px solid #f0f2f5", fontSize: 9 }}><span>{props.role === "admin" ? "شركات قيد التفعيل" : "كل منتجاتك"}</span><b>{count(props.role === "admin" ? props.data!.pendingCompaniesCount : props.data!.productsCount)}</b></div><div style={{ display: "flex", justifyContent: "space-between", padding: "12px 3px", fontSize: 9 }}><span>طلبات جديدة</span><b>{count(data.newOrdersCount)}</b></div></div><button className="p-btn" style={{ width: "100%", marginTop: 12 }} onClick={() => onNavigate(role === "admin" ? "companies" : "products")}>{role === "admin" ? "مراجعة الشركات" : "إدارة منتجاتك"}</button></section></div>
    <section className="p-card"><div className="p-section-title"><h3>أحدث الطلبات</h3><button className="p-link" onClick={() => onNavigate("orders")}>كل الطلبات <ArrowUpLeft size={12} /></button></div><OrderTable rows={data.latestOrders} /></section>
  </div>;
}

export function OrderTable({ rows }: { rows: Order[] }) {
  return <div className="p-table-wrap"><table className="p-table"><thead><tr><th>رقم الطلب</th><th>العميل</th><th>التاريخ</th><th>الحالة</th><th>الإجمالي</th></tr></thead><tbody>{rows.map((order) => <tr key={order.id}><td><b className="p-primary-text">{order.number}</b></td><td>{order.customerName}</td><td>{order.date}</td><td><span className={`p-badge ${order.status === "جديد" ? "info" : order.status === "قيد التجهيز" ? "warn" : ""}`}>{order.status}</span></td><td>{currency(order.total)}</td></tr>)}</tbody></table>{!rows.length && <div className="p-empty">لا توجد طلبات بعد.</div>}</div>;
}
