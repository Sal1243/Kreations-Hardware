"use client";

import { useEffect, useState } from "react";
import { ArrowDown, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

export function WelcomeIntro() {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || sessionStorage.getItem("kh-intro-seen")) return;
    setVisible(true);
    const timer = window.setTimeout(() => dismiss(), 3200);
    return () => window.clearTimeout(timer);
  }, []);
  function dismiss() {
    sessionStorage.setItem("kh-intro-seen", "1");
    setLeaving(true);
    window.setTimeout(() => setVisible(false), 650);
  }
  if (!visible) return null;
  return <div className={`welcome-intro${leaving ? " is-leaving" : ""}`} role="dialog" aria-label="Kreations Hardware welcome">
    <div className="welcome-intro__grain" />
    <div className="welcome-intro__grid" />
    <div className="welcome-intro__beam" />
    <div className="welcome-intro__mark"><span className="welcome-intro__monogram">K</span><BrandMark inverse /></div>
    <div className="welcome-intro__caption"><span>AN EYE FOR THE DETAIL</span><i /><span>01 / 01</span></div>
    <button type="button" className="welcome-intro__skip" onClick={dismiss}>Skip <X size={14} /></button>
    <div className="welcome-intro__scroll"><ArrowDown size={14} /> ENTERING THE SHOWROOM</div>
  </div>;
}
