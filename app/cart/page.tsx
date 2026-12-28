import { CartView } from "@/components/cart-view";
import { currentCustomer } from "@/features/auth/auth.server";

export default async function CartPage() {
  const customer = await currentCustomer().catch(() => null);
  return <CartView address={customer?.address ?? ""} />;
}
