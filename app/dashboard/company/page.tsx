import { notFound } from "next/navigation";
import { CompanyDashboard } from "@/components/portal/CompanyDashboard";
import { COMPANY_PORTAL } from "@/features/companies/company-portal";
import type { SearchParams } from "@/features/shared/list-query";

export const metadata = { title: "بوابة الشركات", robots: { index: false, follow: false } };
export default async function CompanyDashboardPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  if (!COMPANY_PORTAL) notFound();
  return <CompanyDashboard params={await searchParams} />;
}
