import { z } from "zod";
import { COMPANY_PORTAL } from "./company-portal";

export const companyStatuses = ["نشطة", "قيد المراجعة", "موقوفة"] as const;

export const companySchema = z.object({
  id: z.number(), name: z.string(), email: z.string(), phone: z.string().nullable(), city: z.string().nullable(),
  productsCount: z.number(), status: z.enum(companyStatuses), joinedAt: z.string().nullable(),
});

export const companyProfileSchema = z.object({
  name: z.string().trim().min(2, "اكتب اسم الشركة"),
  email: z.string().trim().toLowerCase().pipe(z.email("البريد الإلكتروني غير صحيح")),
  city: z.string().trim().min(2, "اكتب المدينة"),
});

const password = z.string().min(8, "كلمة المرور 8 أحرف على الأقل");
const optionalPassword = z.literal("").transform(() => undefined).or(password);
// لو بوابة الشركات مقفولة، الشركة مش محتاجة كلمة مرور
export const newCompanySchema = companyProfileSchema.extend({
  password: COMPANY_PORTAL ? password : optionalPassword, status: z.enum(companyStatuses),
});
// في التعديل: لو كلمة المرور فاضية، القديمة بتفضل زي ما هي
export const editCompanySchema = companyProfileSchema.extend({ password: optionalPassword });

export type Company = z.infer<typeof companySchema>;
export type CompanyStatus = Company["status"];
export type CompanyProfileInput = z.input<typeof companyProfileSchema>;
export type CompanyFormInput = CompanyProfileInput & { password: string };
