import { SITE_URL } from "@/features/shared/public-url";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, FileText, Truck } from "lucide-react";
import { getCatalog } from "@/features/catalog/catalog.server";
import { productColor } from "@/features/catalog/catalog.schema";
import { currency } from "@/features/shared/format";
import { ProductCard } from "@/components/catalog";
import { ProductDetailActions } from "@/components/product-detail-actions";
import { ProductImageGallery } from "@/components/product-image-gallery";

const siteUrl = SITE_URL;

async function findProduct(slug: string) {
  const { products } = await getCatalog();
  return { products, product: products.find((item) => item.slug === decodeURIComponent(slug)) };
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { product } = await findProduct(slug);
  if (!product) return { title: "المنتج غير موجود", robots: { index: false, follow: false } };
  const imageUrl = product.imageUrl ?? undefined;
  return {
    title: `${product.name} — ${product.category.name}`,
    description: `${product.summary} اطلب عرض سعر لـ${product.name} بعد تحديد مواصفات تطبيقك الصناعي.`,
    keywords: [product.name, product.category.name, "مستلزمات مصانع", "طلب عرض سعر"],
    ...(siteUrl ? { alternates: { canonical: `${siteUrl}/products/${product.slug}/` } } : {}),
    openGraph: {
      type: "article",
      siteName: "PROMAX — حلول نيوماتيك وهيدروليك للمصانع",
      title: `${product.name} | PROMAX`,
      description: product.summary,
      ...(siteUrl ? { url: `${siteUrl}/products/${product.slug}/` } : {}),
      ...(imageUrl ? { images: [imageUrl] } : {}),
    },
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { products, product } = await findProduct(slug);
  if (!product) notFound();
  const { brand } = product;
  const related = products.filter((item) => item.category.id === product.category.id && item.slug !== product.slug).slice(0, 3);
  return (
    <div className="page-shell">
      <div className="container product-detail">
        <div className="breadcrumb"><Link href="/">الرئيسية</Link><i>/</i><Link href="/products/">المنتجات</Link><i>/</i><b>{product.name}</b></div>
        <div className="detail-layout">
          {product.imageUrl && <ProductImageGallery key={product.id} image={product.imageUrl} gallery={product.gallery} productName={product.name} category={product.category.name} color={productColor(product)} />}
          <div className="detail-copy">
            {brand && <div className="detail-brand"><span>العلامة التجارية</span>{brand.imageUrl && <img src={brand.imageUrl} alt={brand.name} />}<b>{brand.name}</b></div>}
            <span className="eyebrow">{product.category.name}</span>
            <h2>{product.name}</h2>
            <p className="detail-summary">{product.summary}</p>
            <p className="detail-description">{product.description}</p>
            <div className="detail-price"><span>السعر</span><b>{currency(product.price)}</b><small>{product.stock > 0 ? "متوفر" : "نفد المخزون"}</small></div>
            <div className="detail-shipping"><Truck size={18} aria-hidden="true" /><span>شحن سريع خلال 24 إلى 72 ساعة</span></div>
            <ProductDetailActions product={product} />
            <div className="detail-note"><FileText size={18} /><span>أرسل صورة القطعة أو مواصفات الخط للمساعدة في تحديد البديل المناسب.</span></div>
          </div>
        </div>
        <div className="detail-specs">
          <h2>معلومات تساعد على الاختيار</h2>
          <ul>{product.applications.map((application) => <li key={application}><Check size={17} />{application}</li>)}</ul>
          <p>يُنصح بمراجعة الضغط ومعدل التدفق والوسط ودرجة الحرارة ومقاسات التوصيل قبل اعتماد المنتج.</p>
        </div>
        {related.length > 0 && (
          <section className="related-products">
            <div className="section-heading"><div><span className="eyebrow">من نفس الفئة</span><h2>قد يناسبك <span>أيضًا</span></h2></div><Link className="text-link" href="/products/">عودة للكتالوج <ArrowLeft size={17} /></Link></div>
            <div className="product-grid">{related.map((item) => <ProductCard key={item.slug} product={item} />)}</div>
          </section>
        )}
      </div>
    </div>
  );
}
