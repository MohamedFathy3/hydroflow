import { products } from "@/lib/products";

export const storeCategories = [
  {
    slug: "pneumatic-air-lines",
    name: "لوازم خطوط الهواء النيوماتيك",
    english: "Pneumatic Air Lines",
    description: "مكوّنات تشغيل وتجهيز خطوط الهواء المضغوط للمصانع، مع منتجات متاحة وطلب مواصفات القطع غير المدرجة.",
    productCategories: ["هواء مضغوط"] as string[],
  },
  {
    slug: "hydraulic-lines",
    name: "لوازم خطوط الهيدروليك",
    english: "Hydraulic Lines",
    description: "مكوّنات دوائر الهيدروليك والحركة الصناعية، مع إمكانية تجهيز طلبك حسب الضغط والتدفق والتطبيق.",
    productCategories: ["هيدروليك"] as string[],
  },
  {
    slug: "pressure-gauges",
    name: "عدادات قياس الضغط والحرارة",
    english: "Pressure Gauges",
    description: "عدادات لمراقبة ضغط الهواء والزيت في التطبيقات الصناعية.",
    productCategories: ["مكوّنات وتحكم"] as string[],
  },
  // {
  //   slug: "stainless-steel-lines",
  //   name: "لوازم خطوط الاستانلس",
  //   english: "Stainless Steel Lines",
  //   description: "لوازم ومكوّنات خطوط الاستانلس الصناعية حسب مواصفات الخامة والمقاس والتطبيق.",
  //   productCategories: [] as string[],
  // },
  {
    slug: "hoses",
    name: "خراطيم ",
    english: "Industrial Hoses",
    description: "خراطيم وتوصيلات الهواء والهيدروليك للاستخدامات الصناعية؛ حدد الوسط والضغط والمقاس عند الطلب.",
    productCategories: ["خراطيم ووصلات"] as string[],
  },
] as const;

export function getStoreCategory(slug: string) {
  return storeCategories.find((category) => category.slug === slug);
}

export function getProductsForStoreCategory(slug: string) {
  const category = getStoreCategory(slug);
  if (!category) return [];
  return products.filter((product) => (category.productCategories as readonly string[]).includes(product.category));
}
