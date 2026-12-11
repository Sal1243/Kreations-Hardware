"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, BookOpen, Menu, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

const primaryLinks = [
  { label: "Brands", href: "/brands" },
  { label: "Wholesale Catalogue", href: "/catalogues" },
  { label: "About", href: "/about" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const keyListener = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", keyListener);
    return () => window.removeEventListener("keydown", keyListener);
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <BrandMark priority />
        <nav className="desktop-nav" aria-label="Main navigation">
          {primaryLinks.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          <Link href="/wholesale">Wholesale</Link>
        </nav>
        <div className="site-header__actions">
          <Link className="icon-button catalogue-trigger" href="/catalogues#catalogue-pdf" aria-label="Open wholesale catalogue PDF" title="Open catalogue PDF"><BookOpen size={18} strokeWidth={1.6} /></Link>
          <Link className="header-cta" href="/contact">Let’s talk <ArrowUpRight size={15} /></Link>
          <button className="icon-button menu-trigger" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
        </div>
      </div>
      <div className={`mobile-panel${menuOpen ? " is-open" : ""}`} aria-hidden={!menuOpen}>
        <div className="mobile-panel__top"><span>Explore Kreations</span><span className="mobile-panel__index">01 / 05</span></div>
        <nav aria-label="Mobile navigation">
          {[...primaryLinks, { label: "Wholesale", href: "/wholesale" }, { label: "Contact", href: "/contact" }].map((item, index) => (
            <Link href={item.href} key={item.href} onClick={close}><small>0{index + 1}</small><span>{item.label}</span><ArrowUpRight size={18} /></Link>
          ))}
        </nav>
        <p>View the four-page wholesale catalogue PDF and contact our team with questions.</p>
      </div>
    </header>
  );
}
