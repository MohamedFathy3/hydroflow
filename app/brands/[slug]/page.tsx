import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ProductCatalog } from "@/components/catalog";
import { brands } from "@/lib/brands";
import { products } from "@/lib/products";

export const dynamicParams = false;

export function generateStaticParams() {
  return brands.map((brand) => ({ slug: brand.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const brand = brands.find((item) => item.slug === slug);
  if (!brand) return { title: "العلامة التجارية غير موجودة", robots: { index: false, follow: false } };

  return {
    title: `منتجات ${brand.name} | PROMAX`,
    description: `تصفح المنتجات المتاحة من علامة ${brand.name} التجارية.`,
  };
}

export default async function BrandProductsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const brand = brands.find((item) => item.slug === slug);
  if (!brand) notFound();

  const brandProducts = products.filter((product) => product.brand === brand.slug);

  return (
    <div className="page-shell">
      <section className="container catalog-page brand-products-page">
        <div className="breadcrumb">
          <Link href="/">الرئيسية</Link><i>/</i><Link href="/products/">كل المنتجات</Link><i>/</i><b>{brand.name}</b>
        </div>
        <div className="brand-products-banner">
          <div className="brand-products-logo"><img src={brand.src} alt={brand.name} /></div>
          <div>
            <span className="eyebrow">العلامة التجارية</span>
            <h1>{brand.name}</h1>
            <p>المنتجات المتاحة من {brand.name}.</p>
          </div>
        </div>
        <div className="catalog-page-heading">
          <div>
            <span className="eyebrow">كتالوج العلامة التجارية</span>
            <h2>منتجات {brand.name} <span>({brandProducts.length})</span></h2>
          </div>
          <Link className="text-link" href="/products/">كل العلامات التجارية <ArrowLeft size={17} /></Link>
        </div>
        {brandProducts.length ? (
          <ProductCatalog products={brandProducts} showBrands={false} />
        ) : (
          <div className="empty-search"><p>لا توجد منتجات مرتبطة بهذه العلامة التجارية حاليًا.</p></div>
        )}
      </section>
    </div>
  );
}
