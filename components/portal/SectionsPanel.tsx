"use client";

import { Search } from "lucide-react";
import { brandService, categoryService, type SectionService } from "@/features/catalog/section.service";
import { useRemote } from "@/features/shared/hooks/use-remote";
import { useSearch } from "@/features/shared/hooks/use-search";
import { Pager } from "./Pager";
import { SectionEditor } from "./SectionEditor";

export function SectionsPanel() {
  return <>
    <SectionTable service={categoryService} title="التصنيفات" label="تصنيف" withDetails />
    <div style={{ marginTop: 32 }}><SectionTable service={brandService} title="العلامات التجارية" label="علامة تجارية" /></div>
  </>;
}

function SectionTable({ service, title, label, withDetails = false }: { service: SectionService; title: string; label: string; withDetails?: boolean }) {
  const search = useSearch();
  const { data, error, loading, refresh } = useRemote(() => service.list({ q: search.q, page: search.page }), [service, search.q, search.page]);
  const rows = data?.items ?? [];
  return <div className="portal-page"><div className="portal-heading"><div><span className="portal-eyebrow">أقسام المتجر</span><h2>{title}</h2></div><div className="portal-actions"><label className="p-search"><Search size={15} /><input value={search.text} onChange={(e) => search.setText(e.target.value)} placeholder="ابحث بالاسم" /></label><SectionEditor service={service} label={label} withDetails={withDetails} onSaved={refresh} /></div></div>
    <section className="p-card"><div className="p-table-wrap"><table className="p-table"><thead><tr><th>الصورة</th><th>الاسم</th><th>الحالة</th><th>إجراء</th></tr></thead><tbody>{rows.map((section) => <tr key={section.id}><td>{section.imageUrl ? <img src={section.imageUrl} alt="" width={56} height={36} style={{ objectFit: "contain" }} /> : "—"}</td><td><b className="p-primary-text">{section.name}</b>{section.title && <small className="p-sub-text">{section.title}</small>}</td><td><span className={`p-badge ${section.active ? "" : "muted"}`}>{section.active ? "ظاهر" : "مخفي"}</span></td><td><SectionEditor service={service} label={label} withDetails={withDetails} section={section} onSaved={refresh} /></td></tr>)}</tbody></table>{!rows.length && <div className="p-empty">{error || (loading ? "جارٍ التحميل…" : "لا توجد نتائج مطابقة.")}</div>}</div><Pager page={search.page} lastPage={data?.lastPage ?? 1} onChange={search.setPage} /></section>
  </div>;
}
