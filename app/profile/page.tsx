import Link from "next/link";
import { ArrowLeft, UserRound } from "lucide-react";
import { CustomerProfile } from "@/components/portal/CustomerProfile";
import { currentCustomer } from "@/features/auth/auth.server";
import { DashboardService } from "@/features/dashboard/dashboard.service";
import { CustomerOrderService } from "@/features/orders/order.service";
import { visitorApi } from "@/features/shared/api/server-api";

export const metadata = { title: "حساب العميل" };
export default async function ProfilePage() {
  const customer = await currentCustomer();
  if (!customer) return <main className="customer-page"><section className="account-card profile-empty"><span className="account-mark"><UserRound size={27} /></span><h1>سجّل الدخول لمتابعة حسابك</h1><p>يمكنك مشاهدة طلباتك وتحديث بيانات التواصل بعد تسجيل الدخول.</p><Link className="account-submit" href="/login">تسجيل الدخول <ArrowLeft size={15} /></Link></section></main>;
  const api = await visitorApi();
  const [stats, orders] = await Promise.all([new DashboardService(api).customer(), new CustomerOrderService(api).list({ perPage: 3 })]);
  return <CustomerProfile customer={customer} stats={stats} orders={orders.items} />;
}
