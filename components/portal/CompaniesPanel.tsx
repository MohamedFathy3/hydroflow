"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import type { Company } from "@/lib/portal/contracts";
import { companyService } from "@/lib/portal/services";
import { usePortalState } from "./use-portal-state";

export function CompaniesPanel({ companies, refresh }: { companies: Company[]; refresh: () => void }) {
  const [search, setSearch] = useState("");
  const rows = companies.filter((company) => `${company.name} ${company.email} ${company.city}`.includes(search));
  const setStatus = (id: string, status: Company["status"]) => { companyService.updateStatus(id, status); refresh(); };
  return <div className="portal-page"><div className="portal-heading"><div><span className="portal-eyebrow">إدارة الموردين</span><h2>الشركات المسجلة</h2><p>راجع بيانات الموردين وفعّل الحسابات بعد التأكد من بيانات النشاط.</p></div><label className="p-search"><Search size={15} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="اسم الشركة أو البريد" /></label></div>
    <section className="p-card"><div className="p-table-wrap"><table className="p-table"><thead><tr><th>الشركة</th><th>المدينة</th><th>المنتجات</th><th>تاريخ التسجيل</th><th>الحالة</th><th>إجراء</th></tr></thead><tbody>{rows.map((company) => <tr key={company.id}><td><b className="p-primary-text">{company.name}</b><small className="p-sub-text">{company.email}</small></td><td>{company.city}</td><td>{company.products}</td><td>{company.joinedAt}</td><td><span className={`p-badge ${company.status === "نشطة" ? "" : company.status === "قيد المراجعة" ? "warn" : "muted"}`}>{company.status}</span></td><td><select aria-label={`تغيير حالة ${company.name}`} value={company.status} onChange={(e) => setStatus(company.id, e.target.value as Company["status"])}><option>نشطة</option><option>قيد المراجعة</option><option>موقوفة</option></select></td></tr>)}</tbody></table>{!rows.length && <div className="p-empty">لا توجد شركات مطابقة.</div>}</div></section>
  </div>;
}
