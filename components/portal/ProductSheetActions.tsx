"use client";

import { useRef, useState } from "react";
import { Download, Upload } from "lucide-react";
import { adminProducts } from "@/features/products/product.service";
import { errorDetails } from "@/features/shared/api/api-error";
import { downloadBlob } from "@/features/shared/download";

export function ProductSheetActions({ onImported }: { onImported: () => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState<"export" | "import" | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [done, setDone] = useState("");
  const run = async (kind: "export" | "import", work: () => Promise<string>) => {
    setBusy(kind); setErrors([]); setDone("");
    try { setDone(await work()); }
    catch (cause) { setErrors(errorDetails(cause)); }
    finally { setBusy(null); }
  };
  const exportSheet = () => run("export", async () => {
    downloadBlob(await adminProducts.exportSheet(), "products.xlsx");
    return "";
  });
  const importSheet = (file: File) => run("import", async () => {
    const { created, updated } = await adminProducts.importSheet(file);
    onImported();
    return `تم الاستيراد. منتجات جديدة: ${created}، ومنتجات تم تعديلها: ${updated}.`;
  });
  return <>
    <section className="p-card" style={{ padding: 14, marginBottom: 14 }}>
      <div className="portal-actions" style={{ justifyContent: "space-between", flexWrap: "wrap" }}>
        <small className="p-sub-text">صدّر المنتجات لملف Excel، عدّل فيه أو أضف صفوفًا جديدة واترك الكود فارغًا، ثم استورد نفس الملف.</small>
        <div className="portal-actions">
          <button className="p-btn" type="button" onClick={exportSheet} disabled={busy !== null}><Download size={15} /> {busy === "export" ? "جارٍ التصدير…" : "تصدير Excel"}</button>
          <button className="p-btn" type="button" onClick={() => input.current?.click()} disabled={busy !== null}><Upload size={15} /> {busy === "import" ? "جارٍ الاستيراد…" : "استيراد Excel"}</button>
          <input ref={input} hidden type="file" accept=".xlsx" aria-label="ملف المنتجات" onChange={(event) => { const file = event.target.files?.[0]; event.target.value = ""; if (file) void importSheet(file); }} />
        </div>
      </div>
      {done && <p role="status" style={{ marginTop: 10, fontSize: 11, color: "#19734b" }}>{done}</p>}
    </section>
    {errors.length > 0 && <div className="p-alert" role="alert" style={{ marginBottom: 14 }}><b>لم تكتمل العملية، ولم يتغير أي منتج:</b><ul style={{ margin: "8px 0 0", paddingInlineStart: 18 }}>{errors.map((message, index) => <li key={index}>{message}</li>)}</ul></div>}
  </>;
}
