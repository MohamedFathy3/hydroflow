"use client";

import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const photos = [
  {
    id: "air-lines",
    eyebrow: "PNEUMATIC CYLINDERS",
    title: "بساتم هواء",
    image: "/product/images (1).jpg",
    alt: "بساتم هواء ومكونات نيوماتيك",
    href: "/categories/pneumatic-air-lines/",
  },
  {
    id: "fittings",
    eyebrow: "QUICK FITTINGS",
    title: "وصلات نيوماتيك سريعة",
    image: "/product/482020829_972895565025597_7202016799767357104_n.jpg",
    alt: "صور وصلات نيوماتيك سريعة",
    href: "/categories/hoses/",
  },
  {
    id: "solenoid-valve",
    eyebrow: "SOLENOID VALVE",
    title: "صمام سلونيد",
    image: "/product/Serie NA_new.jpg",
    alt: "صمامات سولينويد نيوماتيك",
    href: "/categories/pneumatic-air-lines/",
  },


  {
    id: "pressure-control",
    eyebrow: "PRESSURE & TEMPERATURE",
    title: "عدادات قياس الضغط والحرارة",
    image: "/product/741948267_1365966182385198_737224714926684159_n.jpg",
    alt: "عداد قياس الضغط",
    href: "/categories/pressure-gauges/",
  },
];

const fixedPhotos = [
  {
    id: "air-preparation",
    eyebrow: "AIR PREPARATION",
    title: "وحده خدمه ",
    image: "/images/2.jpg",
    alt: "رسم توضيحي لوحدة تحضير الهواء",
    href: "/categories/pneumatic-air-lines/",
  },
  {
    id: "manual-air-valve",
    eyebrow: "MANUAL AIR VALVE",
    title: "بلف هواء يدوي",
    image: "/product/768398691_1392640323051117_3894969435124404197_n.jpg",
    alt: "بلف هواء يدوي للتحكم في تدفق الهواء",
    href: "/categories/pneumatic-air-lines/",
  },
];

export function HeroShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const dragStart = useRef<{ x: number; pointerId: number } | null>(null);
  const didDrag = useRef(false);

  useEffect(() => {
    if (paused || isDragging || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % photos.length), 5500);
    return () => window.clearInterval(timer);
  }, [paused, isDragging]);

  const visiblePhotos = Array.from({ length: 3 }, (_, index) => photos[(active + index) % photos.length]);
  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragStart.current || dragStart.current.pointerId !== event.pointerId) return;
    const offset = event.clientX - dragStart.current.x;
    if (Math.abs(offset) > 8) didDrag.current = true;
    setDragOffset(offset);
  };
  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragStart.current || dragStart.current.pointerId !== event.pointerId) return;
    const offset = event.clientX - dragStart.current.x;
    dragStart.current = null;
    if (Math.abs(offset) > 48) {
      const cardWidth = Math.max(1, event.currentTarget.clientWidth / 3);
      const steps = Math.max(1, Math.round(Math.abs(offset) / cardWidth));
      const direction = offset < 0 ? 1 : -1;
      setActive((current) => (current + direction * steps + photos.length) % photos.length);
    }
    setDragOffset(0);
    setIsDragging(false);
  };
  const handlePointerCancel = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragStart.current || dragStart.current.pointerId !== event.pointerId) return;
    dragStart.current = null;
    didDrag.current = false;
    setDragOffset(0);
    setIsDragging(false);
  };
  const handleClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (!didDrag.current) return;
    event.preventDefault();
    event.stopPropagation();
    didDrag.current = false;
  };

  return (
    <section className="hero-showcase" aria-label="معرض منتجات النيوماتيك والهيدروليك">
      <div className="container">
        <div className="hero-mosaic">
          <div
            className={`hero-instagram-strip${isDragging ? " is-dragging" : ""}`}
            aria-live="off"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
            onClickCapture={handleClickCapture}
            style={{ transform: `translate3d(${dragOffset}px, 0, 0)` }}
          >
            {visiblePhotos.map((photo, index) => (
              <Link
                key={`${photo.id}-${active}`}
                href={photo.href}
                className={`hero-photo-card${photo.id === "fittings" || photo.id === "air-lines" || photo.id === "solenoid-valve" || photo.id === "pressure-control" ? " is-product-photo" : ""}`}
                style={{ animationDelay: `${index * 70}ms` }}
                onPointerDown={(event: ReactPointerEvent<HTMLAnchorElement>) => {
                  if (event.pointerType === "mouse" && event.button !== 0) return;
                  dragStart.current = { x: event.clientX, pointerId: event.pointerId };
                  didDrag.current = false;
                  setIsDragging(true);
                  event.currentTarget.setPointerCapture(event.pointerId);
                }}
              >
                <img src={photo.image} alt={photo.alt} loading="eager" decoding="async" draggable={false} />
                <span className="hero-photo-overlay" dir="rtl">
                  <small>{photo.eyebrow}</small>
                  <b>{photo.title}</b>
                  <i><ArrowLeft size={16} /></i>
                </span>
              </Link>
            ))}
          </div>

          <div className="hero-static-tiles">
            {fixedPhotos.map((photo) => (
              <Link key={photo.id} href={photo.href} className="hero-static-tile">
                <img src={photo.image} alt={photo.alt} loading="eager" decoding="async" />
                <span className="hero-tile-copy">
                  <small>{photo.eyebrow}</small>
                  <b>{photo.title}</b>
                  <i><ArrowLeft size={15} /></i>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
