import { SITE_URL } from "@/features/shared/public-url";
import type { Metadata } from "next";
import { PackageSearch } from "lucide-react";
import { ProductCatalog } from "@/components/catalog";
import { getCatalog } from "@/features/catalog/catalog.server";

const siteUrl = SITE_URL;
export const metadata: Metadata = {
  title: "كتالوج المنتجات الصناعية",
  description: "تصفح مكونات النيوماتيك والهيدروليك وخراطيم ووصلات وتحكم صناعي للمصانع. أضف المنتجات إلى قائمة طلبك واطلب عرض سعر حسب مواصفات التطبيق.",
  keywords: ["كتالوج نيوماتيك", "كتالوج هيدروليك", "مستلزمات صناعية", "صمامات هواء", "خراطيم هيدروليك"],
  ...(siteUrl ? { alternates: { canonical: `${siteUrl}/products/` }, openGraph: { type: "website", siteName: "PROMAX — حلول نيوماتيك وهيدروليك للمصانع", title: "كتالوج المنتجات الصناعية | PROMAX", description: "تصفح مكونات النيوماتيك والهيدروليك للمصانع.", url: `${siteUrl}/products/`, images: [`${siteUrl}/manus-storage/async-images/g4pgnoGSqY23vxCBBX4NhE/image-1.webp`] } } : {}),
};

export default async function ProductsPage() {
  const { products } = await getCatalog();
  return <div className="page-shell"><section className="page-hero"><div className="container"><div className="breadcrumb"><span>الرئيسية</span><i>/</i><b>المنتجات</b></div><span className="eyebrow">كتالوج PROMAX</span><h1 className="products-hero-title">أكبر منصة في مصر لخدمة المصانع</h1><p className="products-hero-subtitle">لقطع الغيار والدعم الفني</p><div className="page-hero-icon"><PackageSearch size={74} strokeWidth={0.8} /></div></div></section><section className="container catalog-page"><div className="catalog-page-heading"><div><span className="eyebrow">مكوّنات لاحتياجات خطوط الإنتاج</span><h2>كل المنتجات <span>({products.length})</span></h2></div><span className="catalog-disclaimer">الأسعار عند الطلب — حسب المواصفات والكمية</span></div><ProductCatalog products={products} /></section></div>;
}
