import Link from "next/link";
import { getCatalogOrEmpty } from "@/features/catalog/catalog.server";

export async function HomeBrandSlider() {
  const { brands } = await getCatalogOrEmpty();
  if (!brands.length) return null;
  return (
    <section className="home-brands-section" aria-labelledby="home-brands-heading">
      <div className="container">
        <div className="home-brands-heading">
          <span className="eyebrow">علامات تجارية موثوقة</span>
          <h2 id="home-brands-heading"> اكتشف العلامات التجارية </h2>
        </div>
      </div>
      <div className="home-brands-marquee" role="region" aria-label="العلامات التجارية">
        <div className="home-brands-track">
          {[false, true].map((isDuplicate) => (
            <div className="home-brands-group" key={String(isDuplicate)} aria-hidden={isDuplicate}>
              {brands.map((brand) => (
                <Link
                  className="home-brand-card"
                  href={`/brands/${brand.slug}/`}
                  key={brand.slug}
                  aria-label={isDuplicate ? undefined : `عرض منتجات ${brand.name}`}
                  tabIndex={isDuplicate ? -1 : undefined}
                >
                  {brand.imageUrl ? <img src={brand.imageUrl} alt={isDuplicate ? "" : brand.name} loading="lazy" decoding="async" /> : <b>{brand.name}</b>}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
