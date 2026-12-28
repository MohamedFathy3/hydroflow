import { currentAdmin } from "@/features/auth/auth.server";
import { BrandService, CategoryService } from "@/features/catalog/section.service";
import { CompanyService } from "@/features/companies/company.service";
import { AdminCustomerService } from "@/features/customers/customer.service";
import { DashboardService } from "@/features/dashboard/dashboard.service";
import { AdminOrderService } from "@/features/orders/order.service";
import { AdminProductService } from "@/features/products/product.service";
import { visitorApi } from "@/features/shared/api/server-api";
import { listQuery, textParam, type SearchParams } from "@/features/shared/list-query";
import { CompaniesPanel } from "./CompaniesPanel";
import { CustomersPanel } from "./CustomersPanel";
import { DashboardOverview } from "./DashboardOverview";
import { DashboardShell } from "./DashboardShell";
import { OrdersPanel } from "./OrdersPanel";
import { PortalLogin } from "./PortalLogin";
import { ProductsPanel } from "./ProductsPanel";
import { SectionsPanel } from "./SectionsPanel";

// Server Component: السيرفر بيتأكد من الأدمن وبيجيب بيانات التاب المفتوح بس، وبيرجّع الصفحة جاهزة
export async function AdminDashboard({ params }: { params: SearchParams }) {
  const admin = await currentAdmin();
  if (!admin) return <PortalLogin role="admin" />;

  const api = await visitorApi();
  const tab = textParam(params, "tab") || "overview";
  const query = listQuery(params);
  const panel = async () => {
    if (tab === "products") return <ProductsPanel role="admin" data={await new AdminProductService(api).list(query)} />;
    if (tab === "orders") return <OrdersPanel role="admin" data={await new AdminOrderService(api).list(query)} />;
    if (tab === "customers") return <CustomersPanel data={await new AdminCustomerService(api).list(query)} />;
    if (tab === "companies") return <CompaniesPanel data={await new CompanyService(api).list(query)} />;
    if (tab === "sections") {
      const [categories, brands] = await Promise.all([
        new CategoryService(api).list(listQuery(params, "category_")), new BrandService(api).list(listQuery(params, "brand_")),
      ]);
      return <SectionsPanel categories={categories} brands={brands} />;
    }
    return null;
  };
  const [overview, content] = await Promise.all([new DashboardService(api).admin(), panel()]);
  return <DashboardShell role="admin" name={admin.name} note="مسؤول النظام" newOrders={overview.newOrdersCount} activeTab={content ? tab : "overview"}>
    {content ?? <DashboardOverview role="admin" name={admin.name} data={overview} />}
  </DashboardShell>;
}
