"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function ProductGallery({ images, title }: { images: string[]; title: string }) {
  const safeImages = useMemo(() => Array.from(new Set(images.filter(Boolean))), [images]);
  const [active, setActive] = useState(0);
  const current = safeImages[active] ?? safeImages[0];
  if (!current) return null;
  return <div className="product-gallery">
    <div className="product-gallery__main"><Image src={current} alt={`${title} — image ${active + 1}`} fill priority sizes="(max-width: 900px) 100vw, 56vw" unoptimized /><span className="product-gallery__count">{String(active + 1).padStart(2,"0")} / {String(safeImages.length).padStart(2,"0")}</span>{safeImages.length > 1 && <><button type="button" className="product-gallery__arrow product-gallery__arrow--prev" aria-label="Previous product image" onClick={() => setActive((active - 1 + safeImages.length) % safeImages.length)}><ChevronLeft size={17} /></button><button type="button" className="product-gallery__arrow product-gallery__arrow--next" aria-label="Next product image" onClick={() => setActive((active + 1) % safeImages.length)}><ChevronRight size={17} /></button></>}</div>
    {safeImages.length > 1 && <div className="product-gallery__thumbs" role="tablist" aria-label={`${title} gallery`}>{safeImages.map((image, index) => <button type="button" role="tab" aria-selected={active === index} aria-label={`Show image ${index + 1}`} className={active === index ? "is-active" : ""} key={image} onClick={() => setActive(index)}><Image src={image} alt="" fill sizes="70px" unoptimized /></button>)}</div>}
  </div>;
}
