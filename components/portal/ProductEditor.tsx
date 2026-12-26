"use client";

import { useState, type FormEvent } from "react";
import { Plus, X } from "lucide-react";
import { productCategories, productDraftSchema, type ProductDraft } from "@/lib/portal/contracts";
import { productService } from "@/lib/portal/services";

export function ProductEditor({ companyId, onSaved }: { companyId: string; onSaved: () => void }) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState<{ title: string; category: ProductDraft["category"]; price: string; stock: string; image: string }>({ title: "", category: productCategories[0], price: "", stock: "", image: "" });
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const result = productDraftSchema.safeParse({ ...form, companyId, price: Number(form.price), stock: Number(form.stock), status: "بانتظار المراجعة", image: form.image || undefined });
    if (!result.success) { setError(result.error.issues[0]?.message ?? "راجع بيانات المنتج"); return; }
    try {
      productService.create(result.data as ProductDraft);
      setForm({ title: "", category: productCategories[0], price: "", stock: "", image: "" });
      setError(""); setOpen(false); onSaved();
    } catch { setError("تعذر حفظ المنتج. راجع البيانات وحاول مجددًا."); }
  };
  return <>
    <button className="p-btn p-btn-primary" onClick={() => setOpen(true)}><Plus size={15} /> إضافة منتج</button>
    {open && <div className="p-modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setOpen(false)}>
      <form className="p-modal" onSubmit={submit}><div className="p-section-title"><h2>إضافة منتج جديد</h2><button className="p-icon-btn" type="button" onClick={() => setOpen(false)} aria-label="إغلاق"><X size={16} /></button></div>
        <p>أدخل مواصفات دقيقة لتسهيل مراجعة المنتج وظهوره للعملاء.</p>{error && <div className="p-alert">{error}</div>}
        <div className="p-form-grid"><label className="p-field full">اسم المنتج<input required minLength={2} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="مثال: صمام تحكم هوائي 5/2" /></label>
          <label className="p-field">التصنيف<select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as ProductDraft["category"] })}>{productCategories.map((category) => <option key={category}>{category}</option>)}</select></label>
          <label className="p-field">السعر بالجنيه<input required type="number" min="1" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></label>
          <label className="p-field">المخزون<input required type="number" min="0" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} /></label>
          <label className="p-field">رابط الصورة<input type="url" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="https://…" /></label></div>
        <div className="portal-actions" style={{ justifyContent: "flex-start", marginTop: 18 }}><button className="p-btn p-btn-primary" type="submit">حفظ وإرسال للمراجعة</button><button className="p-btn" type="button" onClick={() => setOpen(false)}>إلغاء</button></div>
      </form></div>}
  </>;
}
