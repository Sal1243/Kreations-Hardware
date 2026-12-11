"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export function ScrollStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const typeRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let context: { revert: () => void } | undefined;
    let cancelled = false;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([gsapModule, scrollModule]) => {
      if (cancelled || !sectionRef.current || !imageRef.current) return;
      const gsap = gsapModule.gsap;
      const ScrollTrigger = scrollModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);
      context = gsap.context(() => {
        gsap.fromTo(imageRef.current, { scale: 1.12, yPercent: 5 }, {
          scale: 1, yPercent: -3, ease: "none",
          scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: 0.7 },
        });
        if (typeRef.current) gsap.fromTo(typeRef.current, { y: 28, opacity: 0.45 }, {
          y: -12, opacity: 1, ease: "none",
          scrollTrigger: { trigger: sectionRef.current, start: "top 72%", end: "center center", scrub: 0.6 },
        });
      }, sectionRef);
    }).catch(() => undefined);
    return () => { cancelled = true; context?.revert(); };
  }, []);

  return <section ref={sectionRef} className="story-scene" aria-label="Illustrative architectural environment">
    <div className="story-scene__image" ref={imageRef}><Image src="/images/architectural-interior.jpg" alt="Warm oak wardrobe joinery in a softly lit contemporary interior" fill sizes="(max-width: 900px) 100vw, 60vw" priority={false} /></div>
    <span className="story-scene__image-note">ILLUSTRATIVE ENVIRONMENT ART</span>
    <div className="story-scene__shade" />
    <div className="story-scene__content container" ref={typeRef}>
      <span className="eyebrow eyebrow--light"><i /> SMALL DETAILS. BIGGER FEELING.</span>
      <h2>Quietly considered.<br /><em>Always felt.</em></h2>
      <div className="story-scene__bottom"><p>Hardware is more than a finishing touch. It is where material, movement and everyday ritual meet.</p><span>02 — THE ART OF THE FINISH</span></div>
    </div>
    <div className="story-scene__crosshair" aria-hidden="true"><span /><i /></div>
  </section>;
}
