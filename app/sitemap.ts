import { SITE_URL } from "@/features/shared/public-url";
import type { MetadataRoute } from "next";
import { getCatalog } from "@/features/catalog/catalog.server";
import { articles } from "@/lib/articles";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = SITE_URL;
  if (!siteUrl) return [];
  const { categories, products } = await getCatalog();
  const routes = ["", "/products/", "/articles/", ...categories.map((category) => `/categories/${category.slug}/`), ...products.map((product) => `/products/${product.slug}/`), ...articles.map((article) => `/articles/${article.slug}/`)];
  return routes.map((route) => ({ url: `${siteUrl}${route}`, changeFrequency: route.startsWith("/products/") || route.startsWith("/categories/") ? "weekly" : "monthly", priority: route === "" ? 1 : route === "/products/" ? 0.9 : route.startsWith("/categories/") ? 0.8 : 0.7 }));
}
