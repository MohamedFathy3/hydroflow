"use client";

import { useState } from "react";
import type { AdminAccount } from "@/features/auth/auth.schema";
import { adminAuth, companyAuth } from "@/features/auth/auth.service";
import type { Company } from "@/features/companies/company.schema";
import { adminCustomers, companyCustomers } from "@/features/customers/customer.service";
import { dashboardService } from "@/features/dashboard/dashboard.service";
import { adminOrders, companyOrders } from "@/features/orders/order.service";
import { useRemote } from "@/features/shared/hooks/use-remote";
import { DashboardShell } from "./DashboardShell";
import { DashboardOverview } from "./DashboardOverview";
import { ProductsPanel } from "./ProductsPanel";
import { OrdersPanel } from "./OrdersPanel";
import { CompaniesPanel } from "./CompaniesPanel";
import { CustomersPanel } from "./CustomersPanel";
import { CompanySettingsPanel } from "./CompanySettingsPanel";
import { SectionsPanel } from "./SectionsPanel";
import { PortalLogin } from "./PortalLogin";

type Role = "admin" | "company";
export function PortalDashboard({ role }: { role: Role }) {
  return role === "admin" ? <AdminDashboard /> : <CompanyDashboard />;
}

function useSession<Account>(load: () => Promise<Account | null>) {
  const [changed, setChanged] = useState<{ account: Account | null } | null>(null);
  const { data, error, loading } = useRemote(load, []);
  return { account: changed ? changed.account : data, error, loading, setAccount: (account: Account | null) => setChanged({ account }) };
}

function AdminDashboard() {
  const [tab, setTab] = useState("overview");
  const { account, error, loading, setAccount } = useSession<AdminAccount>(() => adminAuth.current());
  const overview = useRemote(() => account ? dashboardService.admin() : Promise.resolve(null), [account?.id, tab]);
  if (loading || error) return <Waiting error={error} />;
  if (!account) return <PortalLogin title="مساحة الإدارة" auth={adminAuth} onLogin={setAccount} />;

  const signOut = async () => { await adminAuth.logout().catch(() => undefined); setTab("overview"); setAccount(null); };
  const content = () => {
    if (tab === "products") return <ProductsPanel role="admin" />;
    if (tab === "orders") return <OrdersPanel service={adminOrders} title="كل الطلبات" />;
    if (tab === "customers") return <CustomersPanel service={adminCustomers} />;
    if (tab === "sections") return <SectionsPanel />;
    if (tab === "companies") return <CompaniesPanel />;
    return <DashboardOverview role="admin" name={account.name} data={overview.data} error={overview.error} onNavigate={setTab} />;
  };
  return <DashboardShell role="admin" name={account.name} note="مسؤول النظام" newOrders={overview.data?.newOrdersCount ?? 0} activeTab={tab} onNavigate={setTab} onSignOut={signOut}>{content()}</DashboardShell>;
}

function CompanyDashboard() {
  const [tab, setTab] = useState("overview");
  const { account, error, loading, setAccount } = useSession<Company>(() => companyAuth.current());
  const overview = useRemote(() => account ? dashboardService.company() : Promise.resolve(null), [account?.id, tab]);
  if (loading || error) return <Waiting error={error} />;
  if (!account) return <PortalLogin title="بوابة الشركاء" auth={companyAuth} onLogin={setAccount} />;

  const signOut = async () => { await companyAuth.logout().catch(() => undefined); setTab("overview"); setAccount(null); };
  const content = () => {
    if (tab === "products") return <ProductsPanel role="company" />;
    if (tab === "orders") return <OrdersPanel service={companyOrders} title="طلبات منتجاتك" />;
    if (tab === "customers") return <CustomersPanel service={companyCustomers} companyOnly />;
    if (tab === "settings") return <CompanySettingsPanel company={account} onSaved={setAccount} />;
    return <DashboardOverview role="company" name={account.name} data={overview.data} error={overview.error} onNavigate={setTab} />;
  };
  return <DashboardShell role="company" name={account.name} note={`حساب شركة: ${account.status}`} newOrders={overview.data?.newOrdersCount ?? 0} activeTab={tab} onNavigate={setTab} onSignOut={signOut}>{content()}</DashboardShell>;
}

function Waiting({ error }: { error: string }) {
  return <div className="portal-page"><div className="p-card p-empty" role="status">{error || "جارٍ التحميل…"}</div></div>;
}
