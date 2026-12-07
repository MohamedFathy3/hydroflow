import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, FileText, Truck } from "lucide-react";
import { getProduct, products } from "@/lib/products";
import { brands } from "@/lib/brands";
import { ProductCard } from "@/components/catalog";
import { ProductDetailActions } from "@/components/product-detail-actions";
import { ProductImageGallery } from "@/components/product-image-gallery";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
export const dynamicParams = false;
export function generateStaticParams() { return products.map((product) => ({ slug: product.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "المنتج غير موجود", robots: { index: false, follow: false } };
  const imageUrl = siteUrl && product.image ? `${siteUrl}${product.image}` : undefined;
  return {
    title: `${product.name} — ${product.category}`,
    description: `${product.summary} اطلب عرض سعر لـ${product.name} بعد تحديد مواصفات تطبيقك الصناعي.`,
    keywords: [product.name, product.category, "مستلزمات مصانع", "طلب عرض سعر"],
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
  const product = getProduct(slug);
  if (!product) notFound();
  const brand = brands.find((item) => item.slug === product.brand);
  const related = products.filter((item) => item.category === product.category && item.slug !== product.slug).slice(0, 3);
  return (
    <div className="page-shell">
      <div className="container product-detail">
        <div className="breadcrumb"><Link href="/">الرئيسية</Link><i>/</i><Link href="/products/">المنتجات</Link><i>/</i><b>{product.name}</b></div>
        <div className="detail-layout">
          {product.image && <ProductImageGallery image={product.image} gallery={product.gallery} productName={product.name} category={product.category} color={product.color} />}
          <div className="detail-copy">
            {brand && <div className="detail-brand"><span>العلامة التجارية</span><img src={brand.src} alt={brand.name} /><b>{brand.name}</b></div>}
            <span className="eyebrow">{product.category}</span>
            <h2>{product.name}</h2>
            <p className="detail-summary">{product.summary}</p>
            <p className="detail-description">{product.description}</p>
            <div className="detail-price"><span>السعر</span><b>{product.price ? `${product.price} ج.م.` : "يُحدّد عند الطلب"}</b><small>سعر موحّد لجميع المنتجات</small></div>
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
