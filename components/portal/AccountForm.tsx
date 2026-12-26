"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowRight, LockKeyhole, Mail, UserRound } from "lucide-react";
import { registerSchema } from "@/lib/portal/contracts";
import { accountService } from "@/lib/portal/services";

type Mode = "login" | "register";
export function AccountForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const registering = mode === "register";
  const [form, setForm] = useState({ name: "", email: "", phone: "", city: "القاهرة", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = (event: FormEvent) => {
    event.preventDefault(); setBusy(true); setError("");
    try {
      if (registering) accountService.register(form);
      else {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) throw new Error("اكتب بريدًا إلكترونيًا صحيحًا.");
        if (form.password.length < 8) throw new Error("كلمة المرور يجب ألا تقل عن 8 أحرف.");
        accountService.login(form.email);
      }
      router.push("/profile");
    } catch (cause) { setError(cause instanceof Error ? cause.message : "حدث خطأ. حاول مرة أخرى."); }
    finally { setBusy(false); }
  };
  return <main className="account-page"><section className="account-card"><Link href="/" className="account-brand"><span>P</span><b>PROMAX</b></Link><div className="account-heading"><span className="portal-eyebrow">مساحة العميل</span><h1>{registering ? "أنشئ حسابك" : "أهلًا بعودتك"}</h1><p>{registering ? "احفظ بياناتك وتابع طلباتك الصناعية بسهولة." : "سجّل الدخول لمتابعة طلباتك وبيانات حسابك."}</p></div>
    <form className="account-form" onSubmit={submit}>{registering && <><label className="account-field"><UserRound size={16} /><input required minLength={2} placeholder="الاسم بالكامل" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label><label className="account-field"><span>☎</span><input required minLength={8} placeholder="رقم الهاتف" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label><label className="account-field"><span>⌖</span><input required placeholder="المدينة" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} /></label></>}
      <label className="account-field"><Mail size={16} /><input required type="email" placeholder="البريد الإلكتروني" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label><label className="account-field"><LockKeyhole size={16} /><input required minLength={8} type="password" placeholder="كلمة المرور (8 أحرف على الأقل)" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
      {error && <div className="p-alert">{error}</div>}<p className="account-demo">للتجربة: <b>noura@promax.demo</b> وكلمة مرور تجريبية 8 أحرف.</p><button className="account-submit" disabled={busy}>{busy ? "جارٍ المتابعة…" : registering ? "إنشاء الحساب" : "تسجيل الدخول"}<ArrowRight size={16} /></button></form>
    <p className="account-switch">{registering ? "لديك حساب بالفعل؟" : "ليس لديك حساب؟"} <Link href={registering ? "/login" : "/register"}>{registering ? "تسجيل الدخول" : "إنشاء حساب"}</Link></p><p className="account-local-note">نسخة واجهات أمامية تجريبية؛ لا يتم إرسال أو حفظ كلمة المرور.</p>
  </section><aside className="account-art"><div><span>منصة PROMAX</span><h2>كل طلباتك<br />في مكان واحد.</h2><p>تابع مشترياتك واطلب مستلزمات مصنعك بثقة.</p></div></aside></main>;
}
