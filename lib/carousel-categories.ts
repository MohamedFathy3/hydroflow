import { storeCategories } from "@/lib/store-categories";

const carouselCategoryDefinitions = [
  { slug: "pneumatic-air-lines", image: "/images/hero-air-lines.svg" },
  { slug: "hydraulic-lines", image: "/images/hero-hydraulics.svg" },
  { slug: "hoses", image: "/images/hero-hydraulic-cylinder.svg" },
  { slug: "pressure-gauges", image: "/images/hero-pressure-control.svg" },
  // { slug: "stainless-steel-lines", image: "/images/hero-fittings.svg" },
] satisfies readonly { slug: (typeof storeCategories)[number]["slug"]; image: string }[];

export const carouselCategories = carouselCategoryDefinitions.map(({ slug, image }) => {
  const category = storeCategories.find((item) => item.slug === slug);
  if (!category) throw new Error(`Carousel category "${slug}" is missing from store categories.`);
  return { ...category, image };
});
