"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { CatalogueDirectoryBrand, CatalogueDirectoryEntry, CatalogueDocumentType } from "@/lib/catalogue-library";
import { CatalogueCard } from "@/components/CatalogueCard";

const documentTypeOrder: CatalogueDocumentType[] = ["Product Catalogue", "Price List", "Brochure", "MRP List"];

export function CatalogueBrowser({ catalogues, brands }: { catalogues: CatalogueDirectoryEntry[]; brands: CatalogueDirectoryBrand[] }) {
  const [query, setQuery] = useState("");
  const [brandSlug, setBrandSlug] = useState("all");
  const [year, setYear] = useState("all");
  const [documentType, setDocumentType] = useState("all");

  const years = useMemo(() => [...new Set(catalogues.flatMap((item) => item.years))].sort((a, b) => b - a), [catalogues]);
  const types = useMemo(() => documentTypeOrder.filter((type) => catalogues.some((item) => item.type === type)), [catalogues]);
  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase();
    return catalogues.filter((item) => {
      const matchesText = !needle || `${item.brandName} ${item.title} ${item.edition} ${item.type}`.toLocaleLowerCase().includes(needle);
      const matchesBrand = brandSlug === "all" || item.brandSlug === brandSlug;
      const matchesYear = year === "all" || (year === "unspecified" ? item.years.length === 0 : item.years.includes(Number(year)));
      const matchesType = documentType === "all" || item.type === documentType;
      return matchesText && matchesBrand && matchesYear && matchesType;
    }).sort((a, b) => a.brandName.localeCompare(b.brandName, "en", { sensitivity: "base" }) || a.title.localeCompare(b.title, "en", { sensitivity: "base" }));
  }, [brandSlug, catalogues, documentType, query, year]);

  const resetFilters = () => { setQuery(""); setBrandSlug("all"); setYear("all"); setDocumentType("all"); };
  const hasFilters = Boolean(query || brandSlug !== "all" || year !== "all" || documentType !== "all");
  const availableCount = catalogues.filter((item) => item.linkStatus === "available").length;

  return <div className="catalogue-browser" id="full-catalogue-library">
    <div className="catalogue-browser__toolbar">
      <label className="catalogue-search"><Search size={17} aria-hidden="true" /><span className="visually-hidden">Search brands and catalogues</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by brand or catalogue name" /></label>
      <div className="catalogue-filters">
        <label><span className="visually-hidden">Filter catalogues by brand</span><SlidersHorizontal size={14} aria-hidden="true" /><select value={brandSlug} onChange={(event) => setBrandSlug(event.target.value)} aria-label="Filter by brand"><option value="all">All brands</option>{brands.map((brand) => <option key={brand.slug} value={brand.slug}>{brand.name}</option>)}</select></label>
        <label><span className="visually-hidden">Filter catalogues by year</span><select value={year} onChange={(event) => setYear(event.target.value)} aria-label="Filter by year"><option value="all">All years</option>{years.map((item) => <option key={item} value={String(item)}>{item}</option>)}{catalogues.some((item) => item.years.length === 0) && <option value="unspecified">Year not specified</option>}</select></label>
        <label><span className="visually-hidden">Filter catalogues by document type</span><select value={documentType} onChange={(event) => setDocumentType(event.target.value)} aria-label="Filter by catalogue type"><option value="all">All document types</option>{types.map((type) => <option key={type} value={type}>{type}</option>)}</select></label>
        {hasFilters && <button className="catalogue-filter-reset" type="button" onClick={resetFilters}><X size={14} /> Clear filters</button>}
      </div>
    </div>

    <div className="catalogue-brand-index" aria-label="Browse brands alphabetically">
      <div className="catalogue-brand-index__heading"><span>Browse brands A–Z</span><small>{brands.length} brands</small></div>
      <div className="catalogue-brand-index__list"><button type="button" className={brandSlug === "all" ? "is-active" : ""} onClick={() => setBrandSlug("all")}>All</button>{brands.map((brand) => <button type="button" key={brand.slug} className={brandSlug === brand.slug ? "is-active" : ""} onClick={() => setBrandSlug(brand.slug)}>{brand.name}</button>)}</div>
    </div>

    <div className="catalogue-results-summary" aria-live="polite"><span><strong>{filtered.length}</strong> {filtered.length === 1 ? "catalogue" : "catalogues"} found</span><span>{availableCount} PDFs available · {catalogues.length - availableCount} link pending</span></div>

    {filtered.length ? <div className="catalogue-grid">{filtered.map((item, index) => <CatalogueCard key={item.id} catalogue={item} index={index} />)}</div> : <div className="empty-state empty-state--compact catalogue-empty-results"><span className="empty-state__index">NO MATCHES</span><h3>No catalogues match those filters.</h3><p>Try another brand, year or document type.</p><button className="quiet-button" type="button" onClick={resetFilters}>Clear search and filters</button></div>}

    <p className="catalogue-drive-note">PDF previews and downloads are served by Google Drive and follow each file’s sharing permissions. If a link is restricted or no longer available, <a href="/contact">contact the Kreations Hardware team</a>.</p>
  </div>;
}
