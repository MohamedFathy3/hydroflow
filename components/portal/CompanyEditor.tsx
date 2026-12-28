"use client";

import { useState, type FormEvent } from "react";
import { Pencil, Plus, X } from "lucide-react";
import { COMPANY_PORTAL } from "@/features/companies/company-portal";
import type { Company } from "@/features/companies/company.schema";
import { companyService } from "@/features/companies/company.service";
import { errorMessage } from "@/features/shared/api/api-error";

const toForm = (company?: Company) => ({ name: company?.name ?? "", email: company?.email ?? "", city: company?.city ?? "", password: "" });

export function CompanyEditor({ company, onSaved }: { company?: Company; onSaved: () => void }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState(toForm(company));
  const start = () => { setForm(toForm(company)); setError(""); setOpen(true); };
  const submit = async (event: FormEvent) => {
    event.preventDefault(); setBusy(true); setError("");
    try {
      if (company) await companyService.update(company.id, form);
      else await companyService.create(form);
      setOpen(false); onSaved();
    } catch (cause) { setError(errorMessage(cause)); }
    finally { setBusy(false); }
  };
  return <>
    {company
      ? <button className="p-icon-btn" onClick={start} title="تعديل الشركة" aria-label={`تعديل ${company.name}`}><Pencil size={14} /></button>
      : <button className="p-btn p-btn-primary" onClick={start}><Plus size={15} /> إضافة شركة</button>}
    {open && <div className="p-modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setOpen(false)}>
      <form className="p-modal" onSubmit={submit}><div className="p-section-title"><h2>{company ? "تعديل الشركة" : "إضافة شركة جديدة"}</h2><button className="p-icon-btn" type="button" onClick={() => setOpen(false)} aria-label="إغلاق"><X size={16} /></button></div>
        <p>{COMPANY_PORTAL ? "الشركة تدخل لوحتها بهذا البريد وكلمة المرور." : "بعد الحفظ يمكنك اختيار الشركة عند إضافة أي منتج."}</p>{error && <div className="p-alert" role="alert">{error}</div>}
        <div className="p-form-grid"><label className="p-field">اسم الشركة<input required minLength={2} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
          <label className="p-field">المدينة<input required minLength={2} value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} /></label>
          <label className="p-field">البريد الإلكتروني<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
          {COMPANY_PORTAL && <label className="p-field">كلمة المرور<input required={!company} minLength={8} type="password" autoComplete="new-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder={company ? "اتركها فارغة لو لن تتغير" : "8 أحرف على الأقل"} /></label>}</div>
        <div className="portal-actions" style={{ justifyContent: "flex-start", marginTop: 18 }}><button className="p-btn p-btn-primary" type="submit" disabled={busy}>{busy ? "جارٍ الحفظ…" : "حفظ"}</button><button className="p-btn" type="button" onClick={() => setOpen(false)}>إلغاء</button></div>
      </form></div>}
  </>;
}
