import { z } from "zod";

// التصنيف والعلامة التجارية زي ما الأدمن بيشوفهم، بالمفعّل والمخفي
export const sectionSchema = z.object({
  id: z.number(), name: z.string(), slug: z.string(), active: z.boolean(), imageUrl: z.string().nullable(),
  title: z.string().nullish(), description: z.string().nullish(),
});

const optional = (max: number) => z.string().trim().max(max, "النص طويل جدًا").transform((value) => value || null);

export const brandFormSchema = z.object({
  name: z.string().trim().min(2, "اكتب الاسم"),
  active: z.boolean(),
});
export const categoryFormSchema = brandFormSchema.extend({ title: optional(255), description: optional(2000) });

export type Section = z.infer<typeof sectionSchema>;
export type SectionForm = z.input<typeof categoryFormSchema>;
