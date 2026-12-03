"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";

export function MotionSystem({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("js-motion");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (reduced || !("IntersectionObserver" in window)) {
      targets.forEach((node) => node.classList.add("is-visible"));
      return () => root.classList.remove("js-motion");
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
    targets.forEach((node) => observer.observe(node));
    return () => {
      observer.disconnect();
      root.classList.remove("js-motion");
    };
  }, [pathname]);
  return <>{children}</>;
}

export function Reveal({ children, className = "", delay = 0, as = "div" }: { children: ReactNode; className?: string; delay?: number; as?: "div" | "section" | "article" }) {
  const Tag = as;
  return <Tag className={className} data-reveal="" style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}>{children}</Tag>;
}
