import { z } from "zod";

export const MAX_CART_ITEMS = 50;

// كود المنتج والكمية بس. الاسم والسعر بييجوا من الباك إند.
export const cartSchema = z.array(z.object({
  productId: z.number().int().positive(),
  quantity: z.number().int().min(1).max(10000),
})).max(MAX_CART_ITEMS);

export type CartItem = z.infer<typeof cartSchema>[number];
