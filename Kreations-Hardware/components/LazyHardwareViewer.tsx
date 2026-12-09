"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const HardwareViewer = dynamic(() => import("@/components/ThreeHardwareViewer").then((module) => module.ThreeHardwareViewer), {
  ssr: false,
  loading: () => <div className="hardware-lazy-placeholder" aria-label="Loading interactive material study"><span className="hardware-lazy-placeholder__orbit" /><span>LOADING MATERIAL STUDY</span></div>,
});

export function LazyHardwareViewer() {
  const host = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = host.current;
    if (!node) return;
    if (!("IntersectionObserver" in window)) { setVisible(true); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
    }, { rootMargin: "120px 0px", threshold: 0.05 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={host} className="hardware-lazy">{visible ? <HardwareViewer /> : <div className="hardware-lazy-placeholder" aria-label="Interactive material study loads as you scroll"><span className="hardware-lazy-placeholder__orbit" /><span>SCROLL TO EXPLORE</span></div>}</div>;
}
