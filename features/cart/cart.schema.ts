import { z } from "zod";

export const MAX_CART_ITEMS = 50;

// كود المنتج والكمية بس. الاسم والسعر بييجوا من الباك إند.
export const cartSchema = z.array(z.object({
  productId: z.number().int().positive(),
  quantity: z.number().int().min(1).max(10000),
})).max(MAX_CART_ITEMS);

export type CartItem = z.infer<typeof cartSchema>[number];

export const CART_COOKIE = "promax-cart";

// شكل الكوكي: كود المنتج:الكمية، وبينهم فاصلة. السيرفر والمتصفح بيقروها بنفس الطريقة.
export function parseCart(value: string | null | undefined): CartItem[] {
  if (!value) return [];
  const pairs = value.split(",").map((pair) => pair.split(":").map(Number));
  const result = cartSchema.safeParse(pairs.map(([productId, quantity]) => ({ productId, quantity })));
  return result.success ? result.data : [];
}
