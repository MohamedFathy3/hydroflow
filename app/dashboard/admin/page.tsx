import { PortalDashboard } from "@/components/portal/PortalDashboard";

export const metadata = { title: "إدارة المنصة" };
export default function AdminDashboardPage() {
  return <PortalDashboard role="admin" />;
}
