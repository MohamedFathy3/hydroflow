"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowLeft, Box, LogOut, MapPin, PackageCheck, Phone, UserRound } from "lucide-react";
import type { CustomerAccount } from "@/features/auth/auth.schema";
import { customerAuth } from "@/features/auth/auth.service";
import { dashboardService } from "@/features/dashboard/dashboard.service";
import { customerOrders } from "@/features/orders/order.service";
import { errorMessage } from "@/features/shared/api/api-error";
import { count, currency } from "@/features/shared/format";
import { useRemote } from "@/features/shared/hooks/use-remote";

export function CustomerProfile() {
  const router = useRouter();
  const [customer, setCustomer] = useState<CustomerAccount | null>(null);
  const [form, setForm] = useState({ name: "", phone: "", city: "", address: "" });
  const [notice, setNotice] = useState("");
  const [failure, setFailure] = useState("");
  const show = (account: CustomerAccount | null) => {
    setCustomer(account);
    if (account) setForm({ name: account.name, phone: account.phone ?? "", city: account.city ?? "", address: account.address ?? "" });
  };
  const { data, error, loading } = useRemote(async () => {
    const account = await customerAuth.current();
    show(account);
    if (!account) return null;
    const [stats, orders] = await Promise.all([dashboardService.customer(), customerOrders.list({ perPage: 3 })]);
    return { stats, orders: orders.items };
  }, []);
  const save = async (event: FormEvent) => {
    event.preventDefault(); setNotice(""); setFailure("");
    try { show(await customerAuth.updateProfile(form)); setNotice("تم تحديث بياناتك."); }
    catch (cause) { setFailure(errorMessage(cause)); }
  };
  const signOut = async () => { await customerAuth.logout().catch(() => undefined); router.push("/"); };
  if (loading || error) return <main className="customer-page"><section className="customer-card p-empty" role="status">{error || "جارٍ التحميل…"}</section></main>;
  if (!customer || !data) return <main className="customer-page"><section className="account-card profile-empty"><span className="account-mark"><UserRound size={27} /></span><h1>سجّل الدخول لمتابعة حسابك</h1><p>يمكنك مشاهدة طلباتك وتحديث بيانات التواصل بعد تسجيل الدخول.</p><Link className="account-submit" href="/login">تسجيل الدخول <ArrowLeft size={15} /></Link></section></main>;
  const { stats, orders } = data;
  return <main className="customer-page"><div className="customer-heading"><div><span className="portal-eyebrow">مساحة العميل</span><h1>أهلًا، {customer.name.split(" ")[0]}</h1><p>من هنا تتابع مشترياتك وتدير بيانات حسابك.</p></div><Link className="p-btn" href="/products/">استكشف المنتجات <ArrowLeft size={14} /></Link></div>
    <div className="customer-grid"><aside className="customer-card"><div className="customer-id"><span className="customer-avatar">{customer.name.slice(0, 1)}</span><div><b>{customer.name}</b><small>{customer.email}</small></div></div><div className="customer-detail"><Phone size={15} />{customer.phone}</div><div className="customer-detail"><MapPin size={15} />{customer.city}</div><Link className="customer-nav selected" href="/profile"><UserRound size={16} />بيانات الحساب</Link><Link className="customer-nav" href="/orders"><Box size={16} />طلباتي</Link><button className="customer-nav" type="button" onClick={signOut} style={{ width: "100%", border: 0, background: "none", font: "inherit", cursor: "pointer" }}><LogOut size={16} />تسجيل الخروج</button></aside>
      <section className="customer-main"><div className="customer-metrics"><article className="customer-stat"><span>عدد الطلبات</span><b>{count(stats.ordersCount)}</b><small>طلب مسجل</small></article><article className="customer-stat"><span>إجمالي المشتريات</span><b>{currency(stats.purchasesTotal)}</b><small>قيمة الطلبات</small></article><article className="customer-stat"><span>الطلبات المكتملة</span><b>{count(stats.completedOrdersCount)}</b><small>عملية ناجحة</small></article></div>
        <section className="customer-card"><div className="account-section-heading"><div><h2>بيانات الحساب</h2><p>تُستخدم بيانات التواصل في متابعة الطلبات.</p></div><UserRound size={18} /></div><form onSubmit={save} className="account-form account-profile-form"><div className="account-form-grid"><label>الاسم بالكامل<input required minLength={2} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label><label>رقم الهاتف<input required minLength={8} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label><label>المدينة<input required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} /></label><label>عنوان التوصيل<input maxLength={255} placeholder="الشارع ورقم المبنى والمنطقة" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></label><label>البريد الإلكتروني<input readOnly value={customer.email} /></label></div>{notice && <div className="account-success" role="status">{notice}</div>}{failure && <div className="p-alert" role="alert">{failure}</div>}<button className="account-submit">حفظ بياناتي</button></form></section>
        <section className="customer-card"><div className="account-section-heading"><div><h2>أحدث الطلبات</h2><p>تابع حالة آخر عمليات الشراء.</p></div><PackageCheck size={18} /></div>{orders.length ? orders.map((order) => <Link className="customer-order" href="/orders" key={order.id}><span><b>{order.number}</b><small>{order.date} • {order.items.length} منتج</small></span><span className="p-badge info">{order.status}</span><strong>{currency(order.total)}</strong></Link>) : <div className="p-empty">لا توجد طلبات حتى الآن. <Link href="/products/" className="p-link">ابدأ التسوق</Link></div>}<Link href="/orders" className="p-link customer-all-orders">عرض كل الطلبات <ArrowLeft size={13} /></Link></section>
      </section></div></main>;
}
