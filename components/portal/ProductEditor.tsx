"use client";

import { useState, type FormEvent } from "react";
import { Pencil, Plus, X } from "lucide-react";
import { useCatalog } from "@/features/catalog/catalog-context";
import { brandService, categoryService } from "@/features/catalog/section.service";
import { companyService } from "@/features/companies/company.service";
import { productStatuses, PUBLISHED, type ManagedProduct, type ProductForm } from "@/features/products/product.schema";
import { adminProducts, companyProducts } from "@/features/products/product.service";
import { errorMessage } from "@/features/shared/api/api-error";

type Option = { id: number; name: string };
type Options = { companies: Option[]; categories: Option[]; brands: Option[] };
type Props = { role: "admin" | "company"; product?: ManagedProduct; onSaved: () => void };

const toForm = (product?: ManagedProduct): ProductForm => ({
  name: product?.name ?? "", categoryId: String(product?.category?.id ?? ""), brandId: String(product?.brand?.id ?? ""),
  price: String(product?.price ?? ""), stock: String(product?.stock ?? ""),
  companyId: String(product?.company?.id ?? ""), status: product?.status ?? PUBLISHED,
  summary: product?.summary ?? "", description: product?.description ?? "",
});

export function ProductEditor({ role, product, onSaved }: Props) {
  const catalog = useCatalog();
  const [options, setOptions] = useState<Options>({ companies: [], categories: catalog.categories, brands: catalog.brands });
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState(toForm(product));
  const [image, setImage] = useState<File | null>(null);
  const service = role === "admin" ? adminProducts : companyProducts;
  const start = async () => {
    setForm(toForm(product)); setImage(null); setError(""); setOpen(true);
    if (role !== "admin") return;
    // الأدمن بياخد القوائم من الباك إند مباشرة، علشان اللي لسه ضايفه يظهر فورًا
    try {
      const [companies, categories, brands] = await Promise.all([companyService.all(), categoryService.all(), brandService.all()]);
      const named = <T extends Option>(items: T[], shown: (item: T) => boolean, note: string) => items.map((item) => ({ id: item.id, name: shown(item) ? item.name : `${item.name} (${note})` }));
      setOptions({
        companies: named(companies, ({ status }) => status === "نشطة", "لا تظهر منتجاتها في المتجر"),
        categories: named(categories, ({ active }) => active, "مخفي"),
        brands: named(brands, ({ active }) => active, "مخفية"),
      });
    } catch (cause) { setError(errorMessage(cause)); }
  };
  const set = (key: keyof ProductForm) => (event: { target: { value: string } }) => setForm({ ...form, [key]: event.target.value });
  const submit = async (event: FormEvent) => {
    event.preventDefault(); setBusy(true); setError("");
    try {
      await (product ? service.update(product.id, form, image) : service.create(form, image));
      setOpen(false); onSaved();
    } catch (cause) { setError(errorMessage(cause)); }
    finally { setBusy(false); }
  };
  return <>
    {product
      ? <button className="p-icon-btn" onClick={start} title="تعديل المنتج" aria-label={`تعديل ${product.name}`}><Pencil size={14} /></button>
      : <button className="p-btn p-btn-primary" onClick={start}><Plus size={15} /> إضافة منتج</button>}
    {open && <div className="p-modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setOpen(false)}>
      <form className="p-modal" onSubmit={submit}><div className="p-section-title"><h2>{product ? "تعديل المنتج" : "إضافة منتج جديد"}</h2><button className="p-icon-btn" type="button" onClick={() => setOpen(false)} aria-label="إغلاق"><X size={16} /></button></div>
        <p>{product && role === "company" ? "تعديل السعر والمخزون يظهر فورًا. أي تعديل آخر يعيد المنتج للمراجعة." : "أدخل مواصفات دقيقة لتسهيل ظهور المنتج للعملاء."}</p>{error && <div className="p-alert" role="alert">{error}</div>}
        <div className="p-form-grid"><label className="p-field full">اسم المنتج<input required minLength={2} maxLength={255} value={form.name} onChange={set("name")} placeholder="مثال: صمام تحكم هوائي 5/2" /></label>
          {role === "admin" && <><label className="p-field">الشركة<select required value={form.companyId} onChange={set("companyId")}><option value="">اختر الشركة</option>{options.companies.map((company) => <option key={company.id} value={company.id}>{company.name}</option>)}</select></label>
            <label className="p-field">الحالة<select value={form.status} onChange={set("status")}>{productStatuses.map((status) => <option key={status}>{status}</option>)}</select></label></>}
          <label className="p-field">التصنيف<select required value={form.categoryId} onChange={set("categoryId")}><option value="">اختر التصنيف</option>{options.categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></label>
          <label className="p-field">العلامة التجارية<select value={form.brandId} onChange={set("brandId")}><option value="">بدون</option>{options.brands.map((brand) => <option key={brand.id} value={brand.id}>{brand.name}</option>)}</select></label>
          <label className="p-field">السعر بالجنيه<input required type="number" min="0.01" step="0.01" value={form.price} onChange={set("price")} /></label>
          <label className="p-field">المخزون<input required type="number" min="0" value={form.stock} onChange={set("stock")} /></label>
          <label className="p-field full">وصف مختصر<input maxLength={500} value={form.summary} onChange={set("summary")} /></label>
          <label className="p-field full">الوصف<textarea rows={3} maxLength={5000} value={form.description} onChange={set("description")} /></label>
          <label className="p-field full">{product?.imageUrl ? "تغيير الصورة (اختياري)" : "صورة المنتج"}<input type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" onChange={(e) => setImage(e.target.files?.[0] ?? null)} /></label></div>
        <div className="portal-actions" style={{ justifyContent: "flex-start", marginTop: 18 }}><button className="p-btn p-btn-primary" type="submit" disabled={busy}>{busy ? "جارٍ الحفظ…" : product ? "حفظ التعديلات" : role === "admin" ? "حفظ المنتج" : "حفظ وإرسال للمراجعة"}</button><button className="p-btn" type="button" onClick={() => setOpen(false)}>إلغاء</button></div>
      </form></div>}
  </>;
}
