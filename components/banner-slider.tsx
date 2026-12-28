"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const banners = [
  { src: "/banners/بلف-هواء.png", alt: "بلف هواء" },
  { src: "/banners/بلوف-هواء.png", alt: "بلوف هواء" },
  { src: "/banners/عدادات-قياس-الضغط-والحرارة.png", alt: "عدادات قياس الضغط والحرارة" },
  { src: "/banners/وحدات-خدمة.png", alt: "وحدات خدمة الهواء" },
  { src: "/banners/وصلات-هواء--air-conecation.png", alt: "وصلات هواء" },
];

export function BannerSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % banners.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const showPrevious = () => setActive((current) => (current - 1 + banners.length) % banners.length);
  const showNext = () => setActive((current) => (current + 1) % banners.length);

  return (
    <section
      className="banner-section"
      aria-label="بانرات المنتجات"
      aria-roledescription="عارض شرائح"
    >
      <div className="banner-slider">
        {banners.map((banner, index) => {
          const distance = index - active;
          const offset = distance > banners.length / 2
            ? distance - banners.length
            : distance < -banners.length / 2
              ? distance + banners.length
              : distance;

          return (
            <div
              key={banner.src}
              className={`banner-slide${index === active ? " is-active" : ""}`}
              role="group"
              aria-roledescription="شريحة"
              aria-label={`${index + 1} من ${banners.length}`}
              aria-hidden={index !== active}
              style={{ transform: `translateX(${offset * 100}%)` }}
            >
              <img src={encodeURI(banner.src)} alt={banner.alt} loading={index === 0 ? "eager" : "lazy"} />
            </div>
          );
        })}
        <button className="banner-arrow banner-arrow-previous" type="button" onClick={showPrevious} aria-label="البانر السابق">
          <ArrowRight size={20} />
        </button>
        <button className="banner-arrow banner-arrow-next" type="button" onClick={showNext} aria-label="البانر التالي">
          <ArrowLeft size={20} />
        </button>
        <div className="banner-dots" role="group" aria-label="اختيار البانر">
          {banners.map((banner, index) => (
            <button
              key={banner.src}
              type="button"
              className={index === active ? "is-active" : ""}
              aria-label={`عرض البانر ${index + 1}`}
              aria-current={index === active ? "true" : undefined}
              onClick={() => setActive(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
