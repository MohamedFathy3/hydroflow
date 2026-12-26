"use client";

import { useState } from "react";
import { DashboardShell } from "./DashboardShell";
import { DashboardOverview } from "./DashboardOverview";
import { ProductsPanel } from "./ProductsPanel";
import { OrdersPanel } from "./OrdersPanel";
import { CompaniesPanel } from "./CompaniesPanel";
import { CustomersPanel } from "./CustomersPanel";
import { CompanySettingsPanel } from "./CompanySettingsPanel";
import { usePortalState } from "./use-portal-state";

type Role = "admin" | "company";
export function PortalDashboard({ role }: { role: Role }) {
  const [tab, setTab] = useState("overview");
  const { state, refresh } = usePortalState();
  const content = () => {
    if (tab === "overview") return <DashboardOverview role={role} state={state} onNavigate={setTab} />;
    if (tab === "products") return <ProductsPanel role={role} state={state} refresh={refresh} />;
    if (tab === "orders") return <OrdersPanel state={state} refresh={refresh} companyOnly={role === "company"} />;
    if (tab === "customers") return <CustomersPanel state={state} companyOnly={role === "company"} />;
    if (tab === "companies" && role === "admin") return <CompaniesPanel companies={state.companies} refresh={refresh} />;
    if (tab === "settings" && role === "company") return <CompanySettingsPanel state={state} refresh={refresh} />;
    return <DashboardOverview role={role} state={state} onNavigate={setTab} />;
  };
  return <DashboardShell role={role} activeTab={tab} onNavigate={setTab}>{content()}</DashboardShell>;
}
