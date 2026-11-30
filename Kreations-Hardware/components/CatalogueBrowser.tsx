"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { ArrowDownToLine, ArrowUpRight, FileText, Search, SlidersHorizontal } from "lucide-react";
import type { Brand, Catalogue, Category } from "@/lib/types";
import { Reveal } from "@/components/MotionSystem";
import { QrCodeButton } from "@/components/QrCodeButton";

export function CatalogueBrowser({ catalogues, brands, categories }: { catalogues: Catalogue[]; brands: Brand[]; categories: Category[] }) {
  const [query, setQuery] = useState("");
  const [brandId, setBrandId] = useState("all");
  const [categoryId, setCategoryId] = useState("all");
  const brandMap = useMemo(() => new Map(brands.map((item) => [item.id, item.name])), [brands]);
  const categoryMap = useMemo(() => new Map(categories.map((item) => [item.id, item.name])), [categories]);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalogues.filter((item) => {
      const brand = brandMap.get(item.brandId ?? "") ?? "";
      const category = categoryMap.get(item.categoryId ?? "") ?? "";
      const matchesQuery = !q || `${item.title} ${item.description ?? ""} ${brand} ${category}`.toLowerCase().includes(q);
      return matchesQuery && (brandId === "all" || item.brandId === brandId) && (categoryId === "all" || item.categoryId === categoryId);
    });
  }, [brandId, brandMap, catalogues, categoryId, categoryMap, query]);
  const clearFilters = () => { setQuery(""); setBrandId("all"); setCategoryId("all"); };
  const brandName = (id?: string) => brandMap.get(id ?? "") ?? "Manufacturer details pending";

  return <>
    <div className="catalogue-filterbar">
      <label className="catalog-search"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search catalogues and documents" aria-label="Search catalogues and resources" /></label>
      <div className="catalog-controls"><label><SlidersHorizontal size={15} /><select value={brandId} onChange={(event) => setBrandId(event.target.value)} aria-label="Filter by manufacturer"><option value="all">All manufacturers</option>{brands.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label><label><select value={categoryId} onChange={(event) => setCategoryId(event.target.value)} aria-label="Filter by product category"><option value="all">All categories</option>{categories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label></div>
    </div>
    {filtered.length ? <div className="catalogue-grid">{filtered.map((item, index) => <Reveal key={item.id} className="catalogue-card" delay={(index % 3) * 80} as="article"><div className="catalogue-card__cover">{item.coverUrl ? <Image src={item.coverUrl} alt={`Cover for ${item.title}`} fill sizes="320px" unoptimized /> : <div className="catalogue-cover-design"><span className="catalogue-cover-design__mark">KH</span><span>{brandName(item.brandId)}</span><i /></div>}<span className="catalogue-card__pdf">PDF</span></div><div className="catalogue-card__info"><small>{brandName(item.brandId)} {item.revision ? `· ${item.revision}` : ""}</small><h3>{item.title}</h3><p>{item.description || "Verified manufacturer document."}</p><div className="catalogue-card__actions"><a href={item.pdfUrl} target="_blank" rel="noreferrer"><FileText size={15} /> Preview PDF</a><a href={item.pdfUrl} download><ArrowDownToLine size={15} /> Download</a>{item.qrDestinationUrl && <QrCodeButton destination={item.qrDestinationUrl} title={item.title} />}</div></div><details className="catalogue-preview"><summary>Preview in showroom <ArrowUpRight size={13} /></summary><iframe src={item.pdfUrl} title={`PDF preview: ${item.title}`} loading="lazy" /></details></Reveal>)}</div> : <div className="empty-state empty-state--compact"><span className="empty-state__index">NO MATCHES</span><h3>No resources match those filters.</h3><p>Try another search, manufacturer or category.</p><button className="quiet-button" type="button" onClick={clearFilters}>Reset filters</button></div>}
  </>;
}
