"use client";

import { useState } from "react";

type Props = {
  image: string;
  gallery?: string[];
  productName: string;
  category: string;
  color: string;
};

export function ProductImageGallery({ image, gallery = [], productName, category, color }: Props) {
  const images = [image, ...gallery];
  const [activeImage, setActiveImage] = useState(image);

  return (
    <div className="detail-media">
      <div className={`detail-art product-${color}`}>
        <img className="detail-product-image" src={activeImage} alt={productName} />
        <span className="detail-art-label">{category}</span>
      </div>
      {gallery.length > 0 && (
        <div className="detail-gallery" role="group" aria-label={`صور ${productName}`}>
          {images.map((src, index) => (
            <button
              type="button"
              key={src}
              aria-label={`عرض صورة ${index + 1} لـ${productName}`}
              aria-pressed={activeImage === src}
              onClick={() => setActiveImage(src)}
            >
              <img src={src} alt="" loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
