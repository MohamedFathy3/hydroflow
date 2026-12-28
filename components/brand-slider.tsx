import Link from "next/link";
import { ProductCard } from "@/components/catalog";
import type { Brand, Product } from "@/features/catalog/catalog.schema";

export function BrandSlider({ brands, products }: { brands: Brand[]; products: Product[] }) {
  const productBrands = new Set(products.map((product) => product.brand?.id));
  const visibleBrands = brands.filter((brand) => productBrands.has(brand.id));

  return (
    <section className="brand-section category-brands" aria-labelledby="brands-heading">
      <div className="container">
        <div className="brand-heading">
          <span className="eyebrow">اختار البراند لعرض منتجاته</span>
          <h2 id="brands-heading">العلامات التجارية</h2>
        </div>
        {visibleBrands.length ? (
          <div className="brand-cards" role="group" aria-label="البراندات المتاحة في هذا التصنيف">
            {visibleBrands.map((brand) => (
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
        ) : (
          <p className="brand-empty">سيتم إضافة البراندات لهذا التصنيف عند توفر بيانات المنتجات.</p>
        )}
        {products.length > 0 && (
          <div className="brand-products" id="category-products">
            <div className="catalog-page-heading">
              <div>
                <span className="eyebrow">منتجات هذا التصنيف</span>
                <h2>كل المنتجات <span>({products.length})</span></h2>
              </div>
            </div>
            <div className="product-grid">
              {products.map((product) => <ProductCard key={product.slug} product={product} />)}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
