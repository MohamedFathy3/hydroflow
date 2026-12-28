"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { Company } from "@/features/companies/company.schema";
import { companyService } from "@/features/companies/company.service";
import { errorMessage } from "@/features/shared/api/api-error";

export function CompanySettingsPanel({ company }: { company: Company }) {
  const router = useRouter();
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: company.name, email: company.email, city: company.city ?? "" });
  const submit = async (event: FormEvent) => {
    event.preventDefault(); setError(""); setSaved(false);
    try { await companyService.updateProfile(form); setSaved(true); router.refresh(); }
    catch (cause) { setError(errorMessage(cause)); }
  };
  return <div className="portal-page"><div className="portal-heading"><div><span className="portal-eyebrow">إعدادات المورد</span><h2>ملف شركتك</h2><p>حافظ على بيانات شركتك محدثة لتسهيل التواصل مع العملاء.</p></div></div><form className="p-card p-form-grid" onSubmit={submit}><label className="p-field">اسم الشركة<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label><label className="p-field">البريد الإلكتروني<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label><label className="p-field">المدينة<input required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} /></label><label className="p-field">حالة التحقق<input readOnly value={company.status} /></label><div className="p-field full"><div className="portal-actions"><button className="p-btn p-btn-primary">حفظ التغييرات</button>{saved && <span className="p-metric-note">تم الحفظ بنجاح</span>}{error && <span className="p-error" role="alert">{error}</span>}</div></div></form></div>;
}
