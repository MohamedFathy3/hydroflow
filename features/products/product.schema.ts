import { z } from "zod";

export const productStatuses = ["منشور", "بانتظار المراجعة", "مسودة"] as const;
export const PUBLISHED = "منشور";

const reference = z.object({ id: z.number(), name: z.string() });

export const managedProductSchema = z.object({
  id: z.number(), name: z.string(), summary: z.string().nullable(), description: z.string().nullable(),
  price: z.number(), stock: z.number(), status: z.enum(productStatuses), imageUrl: z.string().nullable(),
  company: reference.nullable(), category: reference.nullable(), brand: reference.nullable(),
});

const text = (max: number) => z.string().trim().max(max, "النص طويل جدًا").transform((value) => value || null);

export const productFormSchema = z.object({
  name: z.string().trim().min(2, "اكتب اسم المنتج"),
  categoryId: z.coerce.number().int().positive("اختر التصنيف"),
  brandId: z.string().transform((value) => value ? Number(value) : null),
  price: z.coerce.number("السعر غير صحيح").positive("السعر غير صحيح"),
  stock: z.coerce.number("المخزون غير صحيح").int("المخزون غير صحيح").nonnegative("المخزون غير صحيح"),
  summary: text(500),
  description: text(5000),
});

// الأدمن بيختار الشركة صاحبة المنتج وحالته
export const adminProductFormSchema = productFormSchema.extend({
  companyId: z.coerce.number().int().positive("اختر الشركة"),
  status: z.enum(productStatuses),
});

export const importResultSchema = z.object({ created: z.number(), updated: z.number() });

export type ImportResult = z.infer<typeof importResultSchema>;
export type ManagedProduct = z.infer<typeof managedProductSchema>;
export type ProductForm = Record<keyof z.input<typeof adminProductFormSchema>, string>;
