"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import type { Brand, Category, Product } from "@/lib/types";

const primaryLinks = [
  { label: "Products", href: "/products" },
  { label: "Brands", href: "/brands" },
  { label: "Catalogues", href: "/catalogues" },
  { label: "About", href: "/about" },
];

type SearchResult = { title: string; href: string; type: string; description?: string };

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen || searchOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen, searchOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    const keyListener = (event: KeyboardEvent) => { if (event.key === "Escape") setSearchOpen(false); };
    window.addEventListener("keydown", keyListener);
    return () => window.removeEventListener("keydown", keyListener);
  }, [searchOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    let active = true;
    const timer = window.setTimeout(async () => {
      setLoading(true);
      try {
        const response = await fetch("/api/public-content", { cache: "no-store" });
        const data = await response.json() as { categories?: Category[]; products?: Product[]; brands?: Brand[]; catalogues?: { id: string; title: string; description?: string }[] };
        if (!active) return;
        const q = query.trim().toLowerCase();
        const items: SearchResult[] = [
          ...(data.categories ?? []).map((item) => ({ title: item.name, href: `/products/${item.slug}`, type: "Collection", description: item.description })),
          ...(data.products ?? []).map((item) => ({ title: item.name, href: `/products/${item.slug}`, type: "Product", description: item.summary })),
          ...(data.brands ?? []).map((item) => ({ title: item.name, href: `/brands/${item.slug}`, type: "Manufacturer", description: item.description })),
          ...(data.catalogues ?? []).map((item) => ({ title: item.title, href: "/catalogues", type: "Catalogue", description: item.description })),
        ];
        setResults(q ? items.filter((item) => `${item.title} ${item.type} ${item.description ?? ""}`.toLowerCase().includes(q)).slice(0, 7) : items.slice(0, 5));
      } catch { if (active) setResults([]); }
      if (active) setLoading(false);
    }, 120);
    return () => { active = false; window.clearTimeout(timer); };
  }, [query, searchOpen]);

  const close = () => { setMenuOpen(false); setSearchOpen(false); };

  return (
    <>
      <header className="site-header">
        <div className="site-header__inner">
          <BrandMark />
          <nav className="desktop-nav" aria-label="Main navigation">
            {primaryLinks.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
            <Link href="/wholesale">Wholesale</Link>
          </nav>
          <div className="site-header__actions">
            <button className="icon-button search-trigger" type="button" aria-label="Search products and resources" onClick={() => setSearchOpen(true)}><Search size={18} strokeWidth={1.6} /></button>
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
          <p>Architectural hardware, selected for the way you live and build.</p>
        </div>
      </header>

      {searchOpen && <div className="search-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSearchOpen(false); }}>
        <section className="search-dialog" role="dialog" aria-modal="true" aria-label="Search the showroom">
          <div className="search-dialog__top"><span className="eyebrow">Find your detail</span><button className="icon-button" type="button" aria-label="Close search" onClick={() => setSearchOpen(false)}><X size={20} /></button></div>
          <label className="search-field"><Search size={20} /><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search collections, products, brands…" /></label>
          <div className="search-results" aria-live="polite">
            {loading && <p className="search-note">Looking through the showroom…</p>}
            {!loading && results.map((item) => <Link className="search-result" key={`${item.type}-${item.href}`} href={item.href} onClick={() => setSearchOpen(false)}><span><small>{item.type}</small><strong>{item.title}</strong></span><ArrowUpRight size={17} /></Link>)}
            {!loading && query && results.length === 0 && <p className="search-note">No verified listing found. Try a category, or <Link href="/contact" onClick={() => setSearchOpen(false)}>ask our team</Link>.</p>}
            {!query && !loading && <p className="search-note">Browse verified categories or contact the team for current manufacturer catalogues.</p>}
          </div>
          <div className="search-dialog__foot">ESC <span>TO CLOSE</span></div>
        </section>
      </div>}
    </>
  );
}
