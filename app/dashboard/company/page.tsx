import { notFound } from "next/navigation";
import { PortalDashboard } from "@/components/portal/PortalDashboard";
import { COMPANY_PORTAL } from "@/features/companies/company-portal";

export const metadata = { title: "بوابة الشركات" };
export default function CompanyDashboardPage() {
  if (!COMPANY_PORTAL) notFound();
  return <PortalDashboard role="company" />;
}
