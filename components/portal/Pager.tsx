export function Pager({ page, lastPage, onChange }: { page: number; lastPage: number; onChange: (page: number) => void }) {
  if (lastPage < 2) return null;
  return <div className="portal-actions" style={{ justifyContent: "center", marginTop: 14 }}>
    <button className="p-btn" disabled={page <= 1} onClick={() => onChange(page - 1)}>السابق</button>
    <span className="p-sub-text">صفحة {page} من {lastPage}</span>
    <button className="p-btn" disabled={page >= lastPage} onClick={() => onChange(page + 1)}>التالي</button>
  </div>;
}
