import { AdminDashboard } from "@/components/portal/AdminDashboard";
import type { SearchParams } from "@/features/shared/list-query";

export const metadata = { title: "إدارة المنصة", robots: { index: false, follow: false } };
export default async function AdminDashboardPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  return <AdminDashboard params={await searchParams} />;
}
