import { redirect } from "next/navigation";
import { AccountForm } from "@/components/portal/AccountForm";
import { currentCustomer } from "@/features/auth/auth.server";
import { nextPath } from "@/features/auth/next-path";
import type { SearchParams } from "@/features/shared/list-query";

export const metadata = { title: "إنشاء حساب عميل" };
export default async function RegisterPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const next = nextPath((await searchParams).next);
  // لو الـ API واقف، الفورم يظهر عادي
  if (await currentCustomer().catch(() => null)) redirect(next);
  return <AccountForm mode="register" next={next} />;
}
