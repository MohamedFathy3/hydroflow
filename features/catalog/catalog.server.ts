import { connection } from "next/server";
import type { Catalog, ProductDetails } from "./catalog.schema";
import { publicApi } from "@/features/shared/api/server-api";
import { CatalogService } from "./catalog.service";

// المنتج اللي الأدمن يعتمده يظهر في المتجر خلال 15 ثانية، من غير ما كل زيارة تكلم الباك إند
const LIFETIME = 15_000;
const catalogService = new CatalogService(publicApi);
let cached: { catalog: Promise<Catalog<ProductDetails>>; expires: number } | null = null;

export async function getCatalog(): Promise<Catalog<ProductDetails>> {
  await connection();
  if (!cached || cached.expires < Date.now()) {
    const entry = { catalog: catalogService.load(), expires: Date.now() + LIFETIME };
    cached = entry;
    entry.catalog.catch(() => { if (cached === entry) cached = null; });
  }
  return cached.catalog;
}

// للهيدر والصفحة الرئيسية: لو الباك إند واقف، الموقع يفتح من غير منتجات بدل ما يقع كله
export async function getCatalogOrEmpty(): Promise<Catalog<ProductDetails>> {
  await connection();
  try {
    return await getCatalog();
  } catch (cause) {
    console.error("تعذر تحميل الكتالوج من الباك إند", cause);
    return { categories: [], brands: [], products: [] };
  }
}
