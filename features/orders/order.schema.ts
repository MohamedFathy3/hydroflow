import { z } from "zod";
import { cartSchema } from "@/features/cart/cart.schema";

export const orderStatuses = ["جديد", "قيد التجهيز", "تم الشحن", "مكتمل", "ملغي"] as const;
export const CANCELLED = "ملغي";

export const orderSchema = z.object({
  id: z.number(), number: z.string(), customerName: z.string(), customerPhone: z.string().nullable(),
  customerCity: z.string().nullable(), customerAddress: z.string().nullable(), date: z.string(),
  status: z.enum(orderStatuses), total: z.number(), notes: z.string().nullable(),
  items: z.array(z.object({ productId: z.number(), title: z.string(), quantity: z.number(), price: z.number() })),
  // بترجع للشركة بس: false لو الطلب فيه منتجات شركة تانية
  canChangeStatus: z.boolean().default(true),
});

export const checkoutSchema = z.object({
  items: cartSchema.min(1, "عربة التسوق فارغة"),
  address: z.string().trim().min(5, "اكتب عنوان التوصيل بالتفصيل").max(500, "العنوان طويل جدًا"),
  notes: z.string().trim().max(1000, "الملاحظات طويلة جدًا"),
});

export type Order = z.output<typeof orderSchema>;
export type OrderStatus = Order["status"];
export type CheckoutInput = z.input<typeof checkoutSchema>;
