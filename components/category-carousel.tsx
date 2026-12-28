"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCatalog } from "@/features/catalog/catalog-context";

export function CategoryCarousel() {
  const { categories } = useCatalog();
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    const track = trackRef.current;
    const item = track?.querySelector<HTMLElement>(".category-strip-item");
    if (!track || !item) return;

    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 16;
    const distance = item.getBoundingClientRect().width + gap;
    track.scrollBy({ left: direction === "left" ? -distance : distance, behavior: "smooth" });
  };

  return (
    <div className="category-strip" role="region" aria-label="تصنيفات المتجر">
      <button className="category-strip-arrow" type="button" onClick={() => scroll("left")} aria-label="التصنيفات التالية">
        <ArrowLeft size={18} />
      </button>
      <div className="category-strip-track" ref={trackRef} dir="rtl">
        {categories.map((category) => (
          <Link className="category-strip-item" key={category.slug} href={`/categories/${category.slug}/`}>
            {category.imageUrl && <img src={category.imageUrl} alt="" loading="lazy" decoding="async" />}
            <b>{category.title}</b>
          </Link>
        ))}
      </div>
      <button className="category-strip-arrow" type="button" onClick={() => scroll("right")} aria-label="التصنيفات السابقة">
        <ArrowRight size={18} />
      </button>
    </div>
  );
}
