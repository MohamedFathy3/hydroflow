import { storeCategories } from "@/lib/store-categories";

const navigationCategorySlugs = [
  "pneumatic-air-lines",
  "hydraulic-lines",
  // "stainless-steel-lines",
  "pressure-gauges",
  "hoses",
] satisfies readonly (typeof storeCategories)[number]["slug"][];

export const navigationCategories = navigationCategorySlugs.map((slug) => {
  const category = storeCategories.find((item) => item.slug === slug);
  if (!category) throw new Error(`Navigation category "${slug}" is missing from store categories.`);
  return category;
});
