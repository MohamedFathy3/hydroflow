"use client";

import { useState, type FormEvent } from "react";
import { Pencil, Plus, X } from "lucide-react";
import type { Section, SectionForm } from "@/features/catalog/section.schema";
import type { SectionService } from "@/features/catalog/section.service";
import { errorMessage } from "@/features/shared/api/api-error";

type Props = { service: SectionService; label: string; withDetails: boolean; section?: Section; onSaved: () => void };

const toForm = (section?: Section): SectionForm => ({
  name: section?.name ?? "", title: section?.title ?? "", description: section?.description ?? "", active: section?.active ?? true,
});

export function SectionEditor({ service, label, withDetails, section, onSaved }: Props) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState(toForm(section));
  const [image, setImage] = useState<File | null>(null);
  const start = () => { setForm(toForm(section)); setImage(null); setError(""); setOpen(true); };
  const submit = async (event: FormEvent) => {
    event.preventDefault(); setBusy(true); setError("");
    try { await service.save(section?.id ?? null, form, image); setOpen(false); onSaved(); }
    catch (cause) { setError(errorMessage(cause)); }
    finally { setBusy(false); }
  };
  return <>
    {section
      ? <button className="p-icon-btn" onClick={start} title="تعديل" aria-label={`تعديل ${section.name}`}><Pencil size={14} /></button>
      : <button className="p-btn p-btn-primary" onClick={start}><Plus size={15} /> إضافة {label}</button>}
    {open && <div className="p-modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setOpen(false)}>
      <form className="p-modal" onSubmit={submit}><div className="p-section-title"><h2>{section ? "تعديل" : "إضافة"} {label}</h2><button className="p-icon-btn" type="button" onClick={() => setOpen(false)} aria-label="إغلاق"><X size={16} /></button></div>
        {error && <div className="p-alert" role="alert">{error}</div>}
        <div className="p-form-grid"><label className="p-field">الاسم<input required minLength={2} maxLength={255} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
          <label className="p-field">الظهور في المتجر<select value={form.active ? "1" : "0"} onChange={(e) => setForm({ ...form, active: e.target.value === "1" })}><option value="1">ظاهر</option><option value="0">مخفي</option></select></label>
          {withDetails && <><label className="p-field full">العنوان الكامل (اختياري)<input maxLength={255} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="مثال: لوازم خطوط الهيدروليك" /></label>
            <label className="p-field full">الوصف<textarea rows={3} maxLength={2000} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label></>}
          <label className="p-field full">{section?.imageUrl ? "تغيير الصورة (اختياري)" : "الصورة"}<input type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" onChange={(e) => setImage(e.target.files?.[0] ?? null)} /></label></div>
        <div className="portal-actions" style={{ justifyContent: "flex-start", marginTop: 18 }}><button className="p-btn p-btn-primary" type="submit" disabled={busy}>{busy ? "جارٍ الحفظ…" : "حفظ"}</button><button className="p-btn" type="button" onClick={() => setOpen(false)}>إلغاء</button></div>
      </form></div>}
  </>;
}
