"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, Box, MapPin, PackageCheck, Phone, UserRound } from "lucide-react";
import type { Customer, PortalOrder } from "@/lib/portal/contracts";
import { portalRepository } from "@/lib/portal/repository";
import { accountService } from "@/lib/portal/services";

export function CustomerProfile() {
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [orders, setOrders] = useState<PortalOrder[]>([]);
  const [form, setForm] = useState({ name: "", phone: "", city: "" });
  const [notice, setNotice] = useState("");
  useEffect(() => {
    const id = portalRepository.getSessionId();
    const user = portalRepository.read().customers.find((item) => item.id === id);
    setCustomer(user ?? null);
    setOrders(portalRepository.read().orders.filter((order) => order.customerId === id));
    if (user) setForm({ name: user.name, phone: user.phone, city: user.city });
  }, []);
  const save = (event: FormEvent) => {
    event.preventDefault(); if (!customer) return;
    accountService.updateProfile(customer.id, form);
    setCustomer({ ...customer, ...form }); setNotice("تم تحديث بياناتك في هذا المتصفح.");
  };
  if (!customer) return <main className="customer-page"><section className="account-card profile-empty"><span className="account-mark"><UserRound size={27} /></span><h1>سجّل الدخول لمتابعة حسابك</h1><p>يمكنك مشاهدة طلباتك وتحديث بيانات التواصل بعد تسجيل الدخول.</p><Link className="account-submit" href="/login">تسجيل الدخول <ArrowLeft size={15} /></Link></section></main>;
  const spent = orders.reduce((sum, order) => sum + order.total, 0);
  return <main className="customer-page"><div className="customer-heading"><div><span className="portal-eyebrow">مساحة العميل</span><h1>أهلًا، {customer.name.split(" ")[0]}</h1><p>من هنا تتابع مشترياتك وتدير بيانات حسابك.</p></div><Link className="p-btn" href="/products/">استكشف المنتجات <ArrowLeft size={14} /></Link></div>
    <div className="customer-grid"><aside className="customer-card"><div className="customer-id"><span className="customer-avatar">{customer.name.slice(0, 1)}</span><div><b>{customer.name}</b><small>{customer.email}</small></div></div><div className="customer-detail"><Phone size={15} />{customer.phone}</div><div className="customer-detail"><MapPin size={15} />{customer.city}</div><Link className="customer-nav selected" href="/profile"><UserRound size={16} />بيانات الحساب</Link><Link className="customer-nav" href="/orders"><Box size={16} />طلباتي</Link></aside>
      <section className="customer-main"><div className="customer-metrics"><article className="customer-stat"><span>عدد الطلبات</span><b>{orders.length.toLocaleString("ar-EG")}</b><small>طلب مسجل</small></article><article className="customer-stat"><span>إجمالي المشتريات</span><b>{spent.toLocaleString("ar-EG")} ج.م.</b><small>قيمة الطلبات</small></article><article className="customer-stat"><span>الطلبات المكتملة</span><b>{orders.filter((order) => order.status === "مكتمل").length}</b><small>عملية ناجحة</small></article></div>
        <section className="customer-card"><div className="account-section-heading"><div><h2>بيانات الحساب</h2><p>تُستخدم بيانات التواصل في متابعة الطلبات.</p></div><UserRound size={18} /></div><form onSubmit={save} className="account-form account-profile-form"><div className="account-form-grid"><label>الاسم بالكامل<input required minLength={2} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label><label>رقم الهاتف<input required minLength={8} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label><label>المدينة<input required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} /></label><label>البريد الإلكتروني<input readOnly value={customer.email} /></label></div>{notice && <div className="account-success">{notice}</div>}<button className="account-submit">حفظ بياناتي</button></form></section>
        <section className="customer-card"><div className="account-section-heading"><div><h2>أحدث الطلبات</h2><p>تابع حالة آخر عمليات الشراء.</p></div><PackageCheck size={18} /></div>{orders.length ? orders.slice(0, 3).map((order) => <Link className="customer-order" href="/orders" key={order.id}><span><b>{order.id}</b><small>{order.date} • {order.items.length} منتج</small></span><span className="p-badge info">{order.status}</span><strong>{order.total.toLocaleString("ar-EG")} ج.م.</strong></Link>) : <div className="p-empty">لا توجد طلبات حتى الآن. <Link href="/products/" className="p-link">ابدأ التسوق</Link></div>}<Link href="/orders" className="p-link customer-all-orders">عرض كل الطلبات <ArrowLeft size={13} /></Link></section>
      </section></div></main>;
}
