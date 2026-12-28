"use client";

import { useState } from "react";
import { Check, Search } from "lucide-react";
import { PUBLISHED, type ManagedProduct } from "@/features/products/product.schema";
import { adminProducts } from "@/features/products/product.service";
import type { Page } from "@/features/shared/api/base-service";
import { errorMessage } from "@/features/shared/api/api-error";
import { currency } from "@/features/shared/format";
import { useListQuery } from "@/features/shared/hooks/use-list-query";
import { Pager } from "./Pager";
import { ProductSheetActions } from "./ProductSheetActions";
import { ProductEditor } from "./ProductEditor";

export function ProductsPanel({ role, data }: { role: "admin" | "company"; data: Page<ManagedProduct> }) {
  const search = useListQuery();
  const { refresh } = search;
  const [failure, setFailure] = useState("");
  const products = data.items;
  const approve = async (id: number) => {
    try { await adminProducts.publish(id); setFailure(""); }
    catch (cause) { setFailure(errorMessage(cause)); }
    refresh();
  };
  return <div className="portal-page"><div className="portal-heading"><div><span className="portal-eyebrow">كتالوج الموردين</span><h2>{role === "admin" ? "إدارة المنتجات" : "منتجات شركتك"}</h2><p>{role === "admin" ? "أضف المنتجات وحدد الشركة والتصنيف والعلامة التجارية لكل منتج." : "أضف منتجاتك وتابع حالة المراجعة والمخزون."}</p></div><div className="portal-actions"><label className="p-search"><Search size={15} /><input value={search.text} onChange={(e) => search.setText(e.target.value)} placeholder="ابحث عن منتج" /></label><ProductEditor role={role} onSaved={refresh} /></div></div>
    {role === "admin" && <ProductSheetActions onImported={refresh} />}
    {failure && <div className="p-alert" role="alert">{failure}</div>}
    <section className="p-card" aria-busy={search.pending}><div className="p-table-wrap"><table className="p-table"><thead><tr><th>المنتج</th><th>الشركة</th><th>التصنيف</th><th>السعر</th><th>المخزون</th><th>الحالة</th><th>إجراء</th></tr></thead><tbody>{products.map((product) => <tr key={product.id}><td><b className="p-primary-text">{product.name}</b><small className="p-sub-text">كود: {product.id}</small></td><td>{product.company?.name ?? "—"}</td><td>{product.category?.name ?? "—"}</td><td>{currency(product.price)}</td><td>{product.stock > 0 ? `${product.stock} قطعة` : "نفد المخزون"}</td><td><span className={`p-badge ${product.status === "منشور" ? "" : product.status === "مسودة" ? "muted" : "warn"}`}>{product.status}</span></td><td><div className="portal-actions">{role === "admin" && product.status !== PUBLISHED && <button className="p-icon-btn" onClick={() => approve(product.id)} title="اعتماد المنتج ونشره" aria-label={`اعتماد ${product.name}`}><Check size={15} /></button>}<ProductEditor role={role} product={product} onSaved={refresh} /></div></td></tr>)}</tbody></table>{!products.length && <div className="p-empty">لا توجد منتجات مطابقة للبحث.</div>}</div><Pager page={data.page} lastPage={data.lastPage} onChange={search.setPage} /></section>
  </div>;
}
