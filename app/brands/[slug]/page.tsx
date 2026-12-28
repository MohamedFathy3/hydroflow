import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ProductCatalog } from "@/components/catalog";
import { getCatalog } from "@/features/catalog/catalog.server";

async function findBrand(slug: string) {
  const { brands, products } = await getCatalog();
  return { products, brand: brands.find((item) => item.slug === decodeURIComponent(slug)) };
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { brand } = await findBrand(slug);
  if (!brand) return { title: "العلامة التجارية غير موجودة", robots: { index: false, follow: false } };

  return {
    title: `منتجات ${brand.name} | PROMAX`,
    description: `تصفح المنتجات المتاحة من علامة ${brand.name} التجارية.`,
  };
}

export default async function BrandProductsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { products, brand } = await findBrand(slug);
  if (!brand) notFound();

  const brandProducts = products.filter((product) => product.brand?.id === brand.id);

  return (
    <div className="page-shell">
      <section className="container catalog-page brand-products-page">
        <div className="breadcrumb">
          <Link href="/">الرئيسية</Link><i>/</i><Link href="/products/">كل المنتجات</Link><i>/</i><b>{brand.name}</b>
        </div>
        <div className="brand-products-banner">
          <div className="brand-products-logo">{brand.imageUrl && <img src={brand.imageUrl} alt={brand.name} />}</div>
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
