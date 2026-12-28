"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bell, Boxes, Building2, CircleHelp, ClipboardList, LayoutDashboard, LogOut, Package, Settings, ShieldCheck, Tags, Users, UserRound } from "lucide-react";
import { adminAuth, companyAuth } from "@/features/auth/auth.service";
import { useTab } from "@/features/shared/hooks/use-tab";
import styles from "./DashboardShell.module.css";

type Role = "admin" | "company";
type NavItem = { key: string; label: string; icon: typeof LayoutDashboard };
const menus: Record<Role, NavItem[]> = {
  admin: [{ key: "overview", label: "نظرة عامة", icon: LayoutDashboard }, { key: "companies", label: "الشركات", icon: Building2 }, { key: "products", label: "المنتجات", icon: Boxes }, { key: "sections", label: "التصنيفات والبراندات", icon: Tags }, { key: "orders", label: "الطلبات", icon: ClipboardList }, { key: "customers", label: "العملاء", icon: Users }],
  company: [{ key: "overview", label: "نظرة عامة", icon: LayoutDashboard }, { key: "products", label: "منتجاتي", icon: Package }, { key: "orders", label: "الطلبات", icon: ClipboardList }, { key: "customers", label: "العملاء المحتملون", icon: Users }, { key: "settings", label: "ملف الشركة", icon: Settings }],
};

export function DashboardShell({ role, name, note, newOrders, activeTab, children }: { role: Role; name: string; note: string; newOrders: number; activeTab: string; children: React.ReactNode }) {
  const admin = role === "admin";
  const router = useRouter();
  const onNavigate = useTab();
  const onSignOut = async () => {
    await (admin ? adminAuth : companyAuth).logout().catch(() => undefined);
    onNavigate("overview");
    router.refresh();
  };
  const title = admin ? "مساحة الإدارة" : "بوابة الشركاء";
  return <div className={styles.frame}>
    <aside className={styles.sidebar}>
      <Link href="/" className={styles.brand}><span className={styles.brandIcon}>P</span><span><b>PROMAX</b><small>{title}</small></span></Link>
      <div className={styles.workspace}><span className={styles.workspaceIcon}>{admin ? <ShieldCheck size={17} /> : <Building2 size={17} />}</span><span><b>{name}</b><small>{note}</small></span></div>
      <p className={styles.navLabel}>القائمة الرئيسية</p>
      <nav className={styles.nav}>{menus[role].map(({ key, label, icon: Icon }) => <button key={key} onClick={() => onNavigate(key)} className={activeTab === key ? styles.active : ""}><Icon size={18} /><span>{label}</span>{key === "orders" && newOrders > 0 && <i>{newOrders}</i>}</button>)}</nav>
      <div className={styles.sidebarBottom}><Link href="/profile"><UserRound size={17} />حساب العميل</Link><button onClick={onSignOut}><LogOut size={17} />تسجيل الخروج</button><div className={styles.help}><CircleHelp size={17} /><span>تحتاج مساعدة؟<small>مركز الدعم الفني</small></span></div></div>
    </aside>
    <section className={styles.main}><header className={styles.topbar}><div><span className={styles.breadcrumb}>PROMAX / {admin ? "الإدارة" : "الشركة"}</span><h1>{title}</h1></div><div className={styles.topActions}><button aria-label={`طلبات جديدة: ${newOrders}`} onClick={() => onNavigate("orders")}><Bell size={18} />{newOrders > 0 && <i />}</button><span className={styles.avatar}>{name.slice(0, 1)}</span></div></header><div className={styles.content}>{children}</div></section>
  </div>;
}
