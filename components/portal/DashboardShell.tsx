"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bell, Boxes, Building2, ChartNoAxesCombined, CircleHelp, ClipboardList, LayoutDashboard, LogOut, Package, Settings, ShieldCheck, Users, UserRound } from "lucide-react";
import styles from "./DashboardShell.module.css";

type Role = "admin" | "company";
type NavItem = { key: string; label: string; icon: typeof LayoutDashboard };
const menus: Record<Role, NavItem[]> = {
  admin: [{ key: "overview", label: "نظرة عامة", icon: LayoutDashboard }, { key: "companies", label: "الشركات", icon: Building2 }, { key: "products", label: "المنتجات", icon: Boxes }, { key: "orders", label: "الطلبات", icon: ClipboardList }, { key: "customers", label: "العملاء", icon: Users }],
  company: [{ key: "overview", label: "نظرة عامة", icon: LayoutDashboard }, { key: "products", label: "منتجاتي", icon: Package }, { key: "orders", label: "الطلبات", icon: ClipboardList }, { key: "customers", label: "العملاء المحتملون", icon: Users }, { key: "settings", label: "ملف الشركة", icon: Settings }],
};

export function DashboardShell({ role, activeTab, onNavigate, children }: { role: Role; activeTab: string; onNavigate: (tab: string) => void; children: React.ReactNode }) {
  const router = useRouter();
  const admin = role === "admin";
  const title = admin ? "مساحة الإدارة" : "بوابة الشركاء";
  const signOut = () => { router.push("/"); };
  return <div className={styles.frame}>
    <aside className={styles.sidebar}>
      <Link href="/" className={styles.brand}><span className={styles.brandIcon}>P</span><span><b>PROMAX</b><small>{title}</small></span></Link>
      <div className={styles.workspace}><span className={styles.workspaceIcon}>{admin ? <ShieldCheck size={17} /> : <Building2 size={17} />}</span><span><b>{admin ? "إدارة المنصة" : "PROMAX للصناعات"}</b><small>{admin ? "مسؤول النظام" : "حساب شركة موثّق"}</small></span></div>
      <p className={styles.navLabel}>القائمة الرئيسية</p>
      <nav className={styles.nav}>{menus[role].map(({ key, label, icon: Icon }) => <button key={key} onClick={() => onNavigate(key)} className={activeTab === key ? styles.active : ""}><Icon size={18} /><span>{label}</span>{key === "orders" && <i>4</i>}</button>)}</nav>
      <div className={styles.sidebarBottom}><Link href="/profile"><UserRound size={17} />حساب العميل</Link><button onClick={signOut}><LogOut size={17} />العودة للمتجر</button><div className={styles.help}><CircleHelp size={17} /><span>تحتاج مساعدة؟<small>مركز الدعم الفني</small></span></div></div>
    </aside>
    <section className={styles.main}><header className={styles.topbar}><div><span className={styles.breadcrumb}>PROMAX / {admin ? "الإدارة" : "الشركة"}</span><h1>{title}</h1></div><div className={styles.topActions}><span className={styles.demo}><ChartNoAxesCombined size={14} /> وضع تجريبي</span><button aria-label="الإشعارات"><Bell size={18} /><i /></button><span className={styles.avatar}>{admin ? "م" : "P"}</span></div></header><div className={styles.content}>{children}</div></section>
  </div>;
}
