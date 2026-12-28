"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpLeft, Check, Search, SlidersHorizontal } from "lucide-react";
import { productColor, type Product } from "@/features/catalog/catalog.schema";
import { useCatalog } from "@/features/catalog/catalog-context";
import { currency } from "@/features/shared/format";
import { useCart } from "@/components/cart-context";

function productLabel(product: Product) {
  if (product.category.slug === "pneumatic-air-lines") return "PNEUMATIC";
  return product.category.slug === "hydraulic-lines" ? "HYDRAULIC" : "INDUSTRIAL";
}

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  return (
    <article className={`product-card product-${productColor(product)}`}>
      <Link className="product-art" href={`/products/${product.slug}/`} aria-label={`عرض ${product.name}`}>
        {product.imageUrl ? <img className="product-photo" src={product.imageUrl} alt={product.name} loading="lazy" decoding="async" /> : <span className="product-photo-pending">صورة المنتج قيد الإضافة</span>}
        <span className="product-en">{productLabel(product)}</span>
        <span className="product-open"><ArrowUpLeft size={19} /></span>
      </Link>
      <div className="product-info">
        <span className="eyebrow">{product.category.name}</span>
        <h3><Link href={`/products/${product.slug}/`}>{product.name}</Link></h3>
        <p>{product.summary}</p>
        <div className="product-bottom">
          <span className="quote-price">{currency(product.price)}</span>
          <button disabled={product.stock < 1} className={`add-button ${added ? "is-added" : ""}`} onClick={() => { add(product); setAdded(true); window.setTimeout(() => setAdded(false), 1500); }} aria-label={`أضف ${product.name} إلى السلة`}>
            {added ? <Check size={17} /> : <span>+</span>}<span>{product.stock < 1 ? "نفد المخزون" : added ? "أُضيف" : "أضف للطلب"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export function ProductCatalog({ products, showBrands = true }: { products: Product[]; showBrands?: boolean }) {
  const { categories, brands } = useCatalog();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("الكل");
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initialCategory = params.get("category");
    const initialQuery = params.get("q");
    if (initialCategory && categories.some((item) => item.name === initialCategory)) setCategory(initialCategory);
    if (initialQuery) setQuery(initialQuery);
  }, [categories]);
  const filtered = products.filter((product) =>
    (category === "الكل" || product.category.name === category) &&
    `${product.name} ${product.category.name} ${product.brand?.name ?? ""} ${product.summary}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <>
      {showBrands && (
        <div className="products-brand-filter">
          <div className="brand-heading">
            <span className="eyebrow">اختار البراند لعرض منتجاته</span>
            <h2>العلامات التجارية</h2>
          </div>
          <div className="brand-cards" role="group" aria-label="صفحات العلامات التجارية">
            {brands.map((brand) => (
              <Link
                className="brand-card"
                key={brand.slug}
                href={`/brands/${brand.slug}/`}
                aria-label={`عرض منتجات ${brand.name}`}
              >
                <span className="brand-card-image">{brand.imageUrl && <img src={brand.imageUrl} alt={brand.name} loading="lazy" decoding="async" />}</span>
                <span className="brand-card-name">{brand.name}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
      <div className="catalog-tools">
        <label className="search-field"><Search size={19} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ابحث عن منتج أو فئة..." aria-label="ابحث عن منتج" /></label>
        <span className="filter-label"><SlidersHorizontal size={17} /> تصفية حسب الفئة</span>
        <div className="filter-pills" role="group" aria-label="فئات المنتجات">
          {["الكل", ...categories.map((item) => item.name)].map((item) => <button key={item} className={category === item ? "filter-pill active" : "filter-pill"} onClick={() => setCategory(item)}>{item}</button>)}
        </div>
      </div>
      <p className="results-count">{filtered.length} {filtered.length === 1 ? "منتج" : "منتجات"}</p>
      {filtered.length ? <div className="product-grid">{filtered.map((product) => <ProductCard key={product.slug} product={product} />)}</div> : <div className="empty-search"><Search size={26} /><p>لا توجد منتجات مطابقة. جرّب كلمة بحث أو فئة أخرى.</p></div>}
    </>
  );
}
