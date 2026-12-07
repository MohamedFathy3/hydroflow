import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpLeft, PackageSearch } from "lucide-react";
import { notFound } from "next/navigation";
import { BrandSlider } from "@/components/brand-slider";
import { getProductsForStoreCategory, getStoreCategory, storeCategories } from "@/lib/store-categories";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return storeCategories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getStoreCategory(slug);
  if (!category) return { title: "التصنيف غير موجود | PROMAX" };
  const url = `${siteUrl ?? ""}/categories/${category.slug}/`;
  return {
    title: `${category.name} للمصانع | PROMAX`,
    description: category.description,
    keywords: [category.name, category.english, "مستلزمات مصانع", "قطع غيار صناعية"],
    ...(siteUrl ? { alternates: { canonical: url }, openGraph: { type: "website", siteName: "PROMAX — حلول نيوماتيك وهيدروليك للمصانع", title: `${category.name} | PROMAX`, description: category.description, url } } : {}),
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = getStoreCategory(slug);
  if (!category) notFound();
  const categoryProducts = getProductsForStoreCategory(slug);

  return (
    <div className="page-shell">
      <section className="page-hero category-hero">
        <div className="container">
          <div className="breadcrumb"><Link href="/">الرئيسية</Link><i>/</i><b>{category.name}</b></div>
          <span className="eyebrow">{category.english} · تصنيف PROMAX</span>
          <h1>{category.name} <span>لخدمة خطوط الإنتاج.</span></h1>
          <p>{category.description}</p>
          <div className="page-hero-icon"><PackageSearch size={74} strokeWidth={0.8} /></div>
        </div>
      </section>
      {categoryProducts.length ? (
        <BrandSlider products={categoryProducts} />
      ) : (
        <section className="container catalog-page category-results">
          <div className="catalog-page-heading">
            <div><span className="eyebrow">منتجات التصنيف</span><h2>{category.name} <span>(0)</span></h2></div>
            <Link className="text-link" href="/#categories"><ArrowRight size={17} /> كل التصنيفات</Link>
          </div>
          <div className="category-empty">
            <PackageSearch size={34} strokeWidth={1.4} />
            <div><h2>نعمل على إضافة منتجات هذا التصنيف</h2><p>ابعت اسم المنتج أو صورته ومواصفاته، وسنساعدك في تحديد الصنف المناسب لطلبك.</p></div>
            <Link href="/products/" className="button button-dark">تصفّح المنتجات المتاحة <ArrowUpLeft size={17} /></Link>
          </div>
        </section>
      )}
      <section className="container catalog-page category-results category-results-footer">
        <div className="category-neighbors" aria-label="تصنيفات أخرى">
          {storeCategories.filter((item) => item.slug !== slug).map((item) => <Link key={item.slug} href={`/categories/${item.slug}/`}>{item.name}<ArrowUpLeft size={14} /></Link>)}
        </div>
      </section>
    </div>
  );
}
