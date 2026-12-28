"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { companyStatuses, type Company, type CompanyStatus } from "@/features/companies/company.schema";
import { companyService } from "@/features/companies/company.service";
import { errorMessage } from "@/features/shared/api/api-error";
import { useRemote } from "@/features/shared/hooks/use-remote";
import { useSearch } from "@/features/shared/hooks/use-search";
import { CompanyEditor } from "./CompanyEditor";
import { Pager } from "./Pager";

export function CompaniesPanel() {
  const search = useSearch();
  const { data, error, loading, refresh } = useRemote(() => companyService.list({ q: search.q, page: search.page }), [search.q, search.page]);
  const [failure, setFailure] = useState("");
  const rows = data?.items ?? [];
  const setStatus = async (company: Company, status: CompanyStatus) => {
    try { await companyService.changeStatus(company.id, status); setFailure(""); }
    catch (cause) { setFailure(errorMessage(cause)); }
    await refresh();
  };
  return <div className="portal-page"><div className="portal-heading"><div><span className="portal-eyebrow">إدارة الموردين</span><h2>الشركات المسجلة</h2><p>راجع بيانات الموردين وفعّل الحسابات بعد التأكد من بيانات النشاط.</p></div><div className="portal-actions"><label className="p-search"><Search size={15} /><input value={search.text} onChange={(e) => search.setText(e.target.value)} placeholder="اسم الشركة أو البريد" /></label><CompanyEditor onSaved={refresh} /></div></div>
    {failure && <div className="p-alert" role="alert">{failure}</div>}
    <section className="p-card"><div className="p-table-wrap"><table className="p-table"><thead><tr><th>الشركة</th><th>المدينة</th><th>المنتجات</th><th>تاريخ التسجيل</th><th>الحالة</th><th>إجراء</th></tr></thead><tbody>{rows.map((company) => <tr key={company.id}><td><b className="p-primary-text">{company.name}</b><small className="p-sub-text">{company.email}</small></td><td>{company.city}</td><td>{company.productsCount}</td><td>{company.joinedAt}</td><td><span className={`p-badge ${company.status === "نشطة" ? "" : company.status === "قيد المراجعة" ? "warn" : "muted"}`}>{company.status}</span></td><td><select aria-label={`تغيير حالة ${company.name}`} value={company.status} onChange={(e) => setStatus(company, e.target.value as CompanyStatus)}>{companyStatuses.map((status) => <option key={status}>{status}</option>)}</select> <CompanyEditor company={company} onSaved={refresh} /></td></tr>)}</tbody></table>{!rows.length && <div className="p-empty">{error || (loading ? "جارٍ التحميل…" : "لا توجد شركات مطابقة.")}</div>}</div><Pager page={search.page} lastPage={data?.lastPage ?? 1} onChange={search.setPage} /></section>
  </div>;
}
