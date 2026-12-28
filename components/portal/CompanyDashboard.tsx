import { currentCompany } from "@/features/auth/auth.server";
import { CompanyCustomerService } from "@/features/customers/customer.service";
import { DashboardService } from "@/features/dashboard/dashboard.service";
import { CompanyOrderService } from "@/features/orders/order.service";
import { CompanyProductService } from "@/features/products/product.service";
import { visitorApi } from "@/features/shared/api/server-api";
import { listQuery, textParam, type SearchParams } from "@/features/shared/list-query";
import { CompanySettingsPanel } from "./CompanySettingsPanel";
import { CustomersPanel } from "./CustomersPanel";
import { DashboardOverview } from "./DashboardOverview";
import { DashboardShell } from "./DashboardShell";
import { OrdersPanel } from "./OrdersPanel";
import { PortalLogin } from "./PortalLogin";
import { ProductsPanel } from "./ProductsPanel";

export async function CompanyDashboard({ params }: { params: SearchParams }) {
  const company = await currentCompany();
  if (!company) return <PortalLogin role="company" />;

  const api = await visitorApi();
  const tab = textParam(params, "tab") || "overview";
  const query = listQuery(params);
  const panel = async () => {
    if (tab === "products") return <ProductsPanel role="company" data={await new CompanyProductService(api).list(query)} />;
    if (tab === "orders") return <OrdersPanel role="company" data={await new CompanyOrderService(api).list(query)} />;
    if (tab === "customers") return <CustomersPanel companyOnly data={await new CompanyCustomerService(api).list(query)} />;
    if (tab === "settings") return <CompanySettingsPanel company={company} />;
    return null;
  };
  const [overview, content] = await Promise.all([new DashboardService(api).company(), panel()]);
  return <DashboardShell role="company" name={company.name} note={`حساب شركة: ${company.status}`} newOrders={overview.newOrdersCount} activeTab={content ? tab : "overview"}>
    {content ?? <DashboardOverview role="company" name={company.name} data={overview} />}
  </DashboardShell>;
}
