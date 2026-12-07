import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { articles } from "@/lib/articles";
import { storeCategories } from "@/lib/store-categories";

export const dynamic = "force-static";
export const revalidate = false;

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (!siteUrl) return [];
  const routes = ["", "/products/", "/articles/", ...storeCategories.map((category) => `/categories/${category.slug}/`), ...products.map((product) => `/products/${product.slug}/`), ...articles.map((article) => `/articles/${article.slug}/`)];
  return routes.map((route) => ({ url: `${siteUrl}${route}`, changeFrequency: route.startsWith("/products/") || route.startsWith("/categories/") ? "weekly" : "monthly", priority: route === "" ? 1 : route === "/products/" ? 0.9 : route.startsWith("/categories/") ? 0.8 : 0.7 }));
}
