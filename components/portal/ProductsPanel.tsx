"use client";

import { useState } from "react";
import { Check, Search } from "lucide-react";
import type { PortalState } from "@/lib/portal/contracts";
import { portalRepository } from "@/lib/portal/repository";
import { ProductEditor } from "./ProductEditor";

export function ProductsPanel({ role, state, refresh }: { role: "admin" | "company"; state: PortalState; refresh: () => void }) {
  const [search, setSearch] = useState("");
  const products = state.products.filter((product) => role === "admin" || product.companyId === "company-promax").filter((product) => product.title.includes(search));
  const companyName = (id: string) => state.companies.find((company) => company.id === id)?.name ?? "شركة";
  const approve = (id: string) => { portalRepository.update((data) => ({ ...data, products: data.products.map((item) => item.id === id ? { ...item, status: "منشور" } : item) })); refresh(); };
  return <div className="portal-page"><div className="portal-heading"><div><span className="portal-eyebrow">كتالوج الموردين</span><h2>{role === "admin" ? "إدارة المنتجات" : "منتجات شركتك"}</h2><p>{role === "admin" ? "مراجعة واعتماد المنتجات المعروضة على المنصة." : "أضف منتجاتك وتابع حالة المراجعة والمخزون."}</p></div><div className="portal-actions"><label className="p-search"><Search size={15} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="ابحث عن منتج" /></label>{role === "company" && <ProductEditor companyId="company-promax" onSaved={refresh} />}</div></div>
    <section className="p-card"><div className="p-table-wrap"><table className="p-table"><thead><tr><th>المنتج</th><th>الشركة</th><th>التصنيف</th><th>السعر</th><th>المخزون</th><th>الحالة</th><th>إجراء</th></tr></thead><tbody>{products.map((product) => <tr key={product.id}><td><b className="p-primary-text">{product.title}</b><small className="p-sub-text">SKU: {product.id.slice(-6).toUpperCase()}</small></td><td>{companyName(product.companyId)}</td><td>{product.category}</td><td>{product.price.toLocaleString("ar-EG")} ج.م.</td><td>{product.stock > 0 ? `${product.stock} قطعة` : "نفد المخزون"}</td><td><span className={`p-badge ${product.status === "منشور" ? "" : product.status === "مسودة" ? "muted" : "warn"}`}>{product.status}</span></td><td>{role === "admin" && product.status === "بانتظار المراجعة" ? <button className="p-icon-btn" onClick={() => approve(product.id)} title="اعتماد المنتج"><Check size={15} /></button> : <span className="p-sub-text">—</span>}</td></tr>)}</tbody></table>{!products.length && <div className="p-empty">لا توجد منتجات مطابقة للبحث.</div>}</div></section>
  </div>;
}
