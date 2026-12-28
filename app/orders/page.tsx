import { redirect } from "next/navigation";
import { CustomerOrders } from "@/components/portal/CustomerOrders";
import { currentCustomer } from "@/features/auth/auth.server";
import { orderStatuses } from "@/features/orders/order.schema";
import { CustomerOrderService } from "@/features/orders/order.service";
import { visitorApi } from "@/features/shared/api/server-api";
import { listQuery, textParam, type SearchParams } from "@/features/shared/list-query";

export const metadata = { title: "طلباتي" };
export default async function OrdersPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  if (!await currentCustomer()) redirect("/login/?next=/orders/");
  const params = await searchParams;
  const status = orderStatuses.find((item) => item === params.status) ?? null;
  const placed = textParam(params, "placed");
  const { page } = listQuery(params);
  const data = await new CustomerOrderService(await visitorApi()).list({ status: status ?? undefined, page, perPage: 60 });
  return <CustomerOrders data={data} status={status} placed={/^PX-\d+$/.test(placed) ? placed : null} />;
}
