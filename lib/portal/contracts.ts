import { z } from "zod";

export const orderStatuses = ["جديد", "قيد التجهيز", "تم الشحن", "مكتمل", "ملغي"] as const;
export const productStatuses = ["منشور", "بانتظار المراجعة", "مسودة"] as const;
export const productCategories = ["هواء مضغوط", "هيدروليك", "مكوّنات وتحكم", "خراطيم ووصلات"] as const;

export const companySchema = z.object({
  id: z.string(), name: z.string(), email: z.string().email(), city: z.string(),
  status: z.enum(["نشطة", "قيد المراجعة", "موقوفة"]), products: z.number().int().nonnegative(),
  joinedAt: z.string(),
});
export const customerSchema = z.object({
  id: z.string(), name: z.string().min(2), email: z.string().email(), phone: z.string(),
  city: z.string(), joinedAt: z.string(),
});
export const productSchema = z.object({
  id: z.string(), companyId: z.string(), title: z.string().min(2), category: z.enum(productCategories),
  price: z.number().positive(), stock: z.number().int().nonnegative(), status: z.enum(productStatuses),
  image: z.string().optional(), createdAt: z.string(),
});
export const orderItemSchema = z.object({
  productId: z.string(), title: z.string(), quantity: z.number().int().positive(), price: z.number().positive(),
});
export const orderSchema = z.object({
  id: z.string(), customerId: z.string(), customerName: z.string(), date: z.string(),
  status: z.enum(orderStatuses), total: z.number().nonnegative(), items: z.array(orderItemSchema),
});
export const portalStateSchema = z.object({
  companies: z.array(companySchema), customers: z.array(customerSchema),
  products: z.array(productSchema), orders: z.array(orderSchema),
});
export const productDraftSchema = productSchema.omit({ id: true, createdAt: true });
export const registerSchema = z.object({
  name: z.string().min(2, "اكتب الاسم بالكامل"), email: z.string().email("البريد الإلكتروني غير صحيح"),
  phone: z.string().min(8, "رقم الهاتف غير مكتمل"), city: z.string().min(2, "اكتب المدينة"),
  password: z.string().min(8, "كلمة المرور 8 أحرف على الأقل"),
});
export const profileSchema = customerSchema.pick({ name: true, phone: true, city: true });

export type Company = z.infer<typeof companySchema>;
export type Customer = z.infer<typeof customerSchema>;
export type PortalProduct = z.infer<typeof productSchema>;
export type PortalOrder = z.infer<typeof orderSchema>;
export type PortalState = z.infer<typeof portalStateSchema>;
export type ProductDraft = z.infer<typeof productDraftSchema>;
