import { z } from "zod";

export const categorySchema = z.object({
  id: z.number(), slug: z.string(), name: z.string(), title: z.string().nullable(), englishName: z.string().nullable(),
  description: z.string().nullable(), icon: z.string().nullable(), imageUrl: z.string().nullable(),
}).transform(({ title, englishName, description, ...category }) => ({
  ...category, title: title || category.name, english: englishName ?? "", description: description ?? "",
}));

export const brandSchema = z.object({
  id: z.number(), slug: z.string(), name: z.string(), imageUrl: z.string().nullable(),
});

const reference = z.object({ id: z.number(), slug: z.string(), name: z.string() });

export const catalogProductSchema = z.object({
  id: z.number(), slug: z.string(), name: z.string(), summary: z.string().nullable(), description: z.string().nullable(),
  applications: z.array(z.string()), price: z.number(), stock: z.number(),
  category: reference, brand: reference.extend({ imageUrl: z.string().nullable() }).nullable(), imageUrl: z.string().nullable(),
  gallery: z.array(z.object({ fullUrl: z.string() })),
}).transform(({ summary, description, gallery, ...product }) => ({
  ...product, summary: summary ?? "", description: description ?? "", gallery: gallery.map((item) => item.fullUrl),
}));

export type Category = z.output<typeof categorySchema>;
export type Brand = z.infer<typeof brandSchema>;
export type ProductDetails = z.output<typeof catalogProductSchema>;
// بيانات الكارت بس، علشان الوصف والمعرض ميتبعتوش مع كل صفحة
export type Product = Omit<ProductDetails, "description" | "applications" | "gallery">;
export type Catalog<P = Product> = { categories: Category[]; brands: Brand[]; products: P[] };

export const productColor = (product: Product) => {
  if (product.category.slug === "hydraulic-lines") return "orange";
  return product.category.slug === "hoses" ? "teal" : "blue";
};
