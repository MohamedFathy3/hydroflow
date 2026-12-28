import { z } from "zod";

const email = z.string().trim().toLowerCase().pipe(z.email("البريد الإلكتروني غير صحيح"));

export const loginSchema = z.object({ email, password: z.string().min(1, "اكتب كلمة المرور") });

export const registerSchema = z.object({
  name: z.string().trim().min(2, "اكتب الاسم بالكامل"),
  email,
  phone: z.string().trim().min(8, "رقم الهاتف غير مكتمل"),
  city: z.string().trim().min(2, "اكتب المدينة"),
  password: z.string().min(8, "كلمة المرور 8 أحرف على الأقل"),
});

export const profileSchema = registerSchema.pick({ name: true, phone: true, city: true }).extend({
  address: z.string().trim().refine((value) => !value || value.length >= 5, "اكتب العنوان بالتفصيل"),
});

export const customerAccountSchema = z.object({
  id: z.number(), name: z.string(), email: z.string(),
  phone: z.string().nullable(), city: z.string().nullable(), address: z.string().nullable(),
});

export const adminAccountSchema = z.object({ id: z.number(), name: z.string(), email: z.string() });

export type LoginInput = z.input<typeof loginSchema>;
export type RegisterInput = z.input<typeof registerSchema>;
export type ProfileInput = z.input<typeof profileSchema>;
export type CustomerAccount = z.infer<typeof customerAccountSchema>;
export type AdminAccount = z.infer<typeof adminAccountSchema>;
