"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowRight, LockKeyhole, Mail } from "lucide-react";
import { adminAuth, companyAuth } from "@/features/auth/auth.service";
import { errorMessage } from "@/features/shared/api/api-error";

export function PortalLogin({ role }: { role: "admin" | "company" }) {
  const router = useRouter();
  const title = role === "admin" ? "مساحة الإدارة" : "بوابة الشركاء";
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (event: FormEvent) => {
    event.preventDefault(); setBusy(true); setError("");
    try { await (role === "admin" ? adminAuth : companyAuth).login(form); router.refresh(); }
    catch (cause) { setError(errorMessage(cause)); setBusy(false); }
  };
  return <div className="account-page"><section className="account-card"><Link href="/" className="account-brand"><span>P</span><b>PROMAX</b></Link><div className="account-heading"><span className="portal-eyebrow">{title}</span><h1>تسجيل الدخول</h1><p>ادخل ببيانات حسابك للوصول إلى لوحة التحكم.</p></div>
    <form className="account-form" onSubmit={submit}><label className="account-field"><Mail size={16} /><input required type="email" autoComplete="username" placeholder="البريد الإلكتروني" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label><label className="account-field"><LockKeyhole size={16} /><input required type="password" autoComplete="current-password" placeholder="كلمة المرور" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
      {error && <div className="p-alert" role="alert">{error}</div>}<button className="account-submit" disabled={busy}>{busy ? "جارٍ المتابعة…" : "تسجيل الدخول"}<ArrowRight size={16} /></button></form>
  </section><aside className="account-art"><div><span>منصة PROMAX</span><h2>إدارة أعمالك<br />في مكان واحد.</h2><p>تابع المنتجات والطلبات والعملاء من لوحة واحدة.</p></div></aside></div>;
}
