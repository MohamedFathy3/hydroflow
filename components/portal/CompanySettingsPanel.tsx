"use client";

import { useState, type FormEvent } from "react";
import type { PortalState } from "@/lib/portal/contracts";
import { portalRepository } from "@/lib/portal/repository";

export function CompanySettingsPanel({ state, refresh }: { state: PortalState; refresh: () => void }) {
  const company = state.companies.find((item) => item.id === "company-promax");
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({ name: company?.name ?? "", email: company?.email ?? "", city: company?.city ?? "" });
  const submit = (event: FormEvent) => {
    event.preventDefault();
    portalRepository.update((data) => ({ ...data, companies: data.companies.map((item) => item.id === "company-promax" ? { ...item, ...form } : item) }));
    refresh(); setSaved(true); window.setTimeout(() => setSaved(false), 2400);
  };
  return <div className="portal-page"><div className="portal-heading"><div><span className="portal-eyebrow">إعدادات المورد</span><h2>ملف شركتك</h2><p>حافظ على بيانات شركتك محدثة لتسهيل التواصل مع العملاء.</p></div></div><form className="p-card p-form-grid" onSubmit={submit}><label className="p-field">اسم الشركة<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label><label className="p-field">البريد الإلكتروني<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label><label className="p-field">المدينة<input required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} /></label><label className="p-field">حالة التحقق<input readOnly value={company?.status ?? "قيد المراجعة"} /></label><div className="p-field full"><div className="portal-actions"><button className="p-btn p-btn-primary">حفظ التغييرات</button>{saved && <span className="p-metric-note">تم الحفظ محليًا بنجاح</span>}</div></div></form></div>;
}
