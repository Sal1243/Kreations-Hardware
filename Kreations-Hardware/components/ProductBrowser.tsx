"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Search, SlidersHorizontal } from "lucide-react";
import type { Brand, Category, Product } from "@/lib/types";
import { CategoryCard } from "@/components/CategoryCard";

export function ProductBrowser({ categories, products, brands = [] }: { categories: Category[]; products: Product[]; brands?: Brand[] }) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [sort, setSort] = useState("featured");
  const categoryMap = useMemo(() => new Map(categories.map((item) => [item.id, item.name])), [categories]);
  const brandMap = useMemo(() => new Map(brands.map((item) => [item.id, item.name])), [brands]);
  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return categories.filter((category) => {
      const matchesQuery = !q || `${category.name} ${category.description}`.toLowerCase().includes(q);
      return matchesQuery && (selectedCategory === "all" || category.id === selectedCategory);
    });
  }, [categories, query, selectedCategory]);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matches = products.filter((product) => {
      const matchesQuery = !q || `${product.name} ${product.summary} ${categoryMap.get(product.categoryId) ?? ""} ${brandMap.get(product.brandId ?? "") ?? ""}`.toLowerCase().includes(q);
      const matchesBrand = selectedBrand === "all" || product.brandId === selectedBrand;
      return matchesQuery && matchesBrand && (selectedCategory === "all" || product.categoryId === selectedCategory);
    });
    if (sort === "name") matches.sort((a, b) => a.name.localeCompare(b.name));
    return matches;
  }, [brandMap, categoryMap, products, query, selectedBrand, selectedCategory, sort]);
  const clearFilters = () => { setQuery(""); setSelectedCategory("all"); setSelectedBrand("all"); };

  return <>
    <div className="catalog-toolbar">
      <label className="catalog-search"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the portfolio" aria-label="Search product portfolio" /></label>
      <div className="catalog-controls"><label><SlidersHorizontal size={16} /><select value={selectedCategory} onChange={(event) => setSelectedCategory(event.target.value)} aria-label="Filter by category"><option value="all">All categories</option>{categories.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}</select></label>{products.length > 0 && brands.length > 0 && <label><select value={selectedBrand} onChange={(event) => setSelectedBrand(event.target.value)} aria-label="Filter by manufacturer"><option value="all">All manufacturers</option>{brands.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}</select></label>}<label className="sort-control"><span>Sort</span><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort product portfolio"><option value="featured">Featured</option><option value="name">Name A–Z</option></select></label></div>
    </div>

    {products.length > 0 ? <>
      <div className="product-grid">{filtered.map((product) => <article className="product-card" key={product.id}>
        <Link className="product-card__image" href={`/products/${product.slug}`} style={{ backgroundImage: `url('${product.image || "/images/material-study.jpg"}')` }} aria-label={`View ${product.name}`}><span className="product-card__tag">{categoryMap.get(product.categoryId) ?? "Collection"}{product.brandId && brandMap.get(product.brandId) ? ` · ${brandMap.get(product.brandId)}` : ""}</span><span className="product-card__arrow"><ArrowUpRight size={18} /></span></Link>
        <div className="product-card__body"><div><h2><Link href={`/products/${product.slug}`}>{product.name}</Link></h2><p>{product.summary || "Enquire for verified specifications and product documentation."}</p></div><Link href={`/products/${product.slug}`} className="product-card__link">Explore details <ArrowUpRight size={14} /></Link></div>
      </article>)}</div>
      {filtered.length === 0 && <div className="empty-state empty-state--compact"><span className="empty-state__index">NO MATCHES</span><h3>Nothing found for that search.</h3><p>Try another term or reset the category and manufacturer filters.</p><button className="quiet-button" type="button" onClick={clearFilters}>Reset filters</button></div>}
      <div className="category-grid category-grid--products">{categories.map((category, index) => <CategoryCard category={category} index={index} key={category.id} />)}</div>
    </> : <>
      <div className="portfolio-empty">
        <div className="portfolio-empty__copy"><span className="eyebrow"><i /> VERIFIED PRODUCT PORTFOLIO</span><h2>Start with a<br /><em>product family.</em></h2><p>Our product records are being prepared from verified business and manufacturer material. In the meantime, explore the confirmed portfolio categories below and ask us for current options, specifications or catalogues.</p><span className="portfolio-empty__note"><span className="status-dot" /> Product-level records appear here once they are approved in the admin dashboard.</span></div>
        <div className="portfolio-empty__visual"><span className="blueprint-line blueprint-line--one" /><span className="blueprint-line blueprint-line--two" /><div className="blueprint-orbit"><span className="blueprint-pin" /><span className="blueprint-orbit__label">DETAIL<br />01—06</span></div><span className="portfolio-empty__visual-note">AN OPEN INDEX<br />OF VERIFIED CATEGORIES</span></div>
      </div>
      <div className="category-grid category-grid--products">{filteredCategories.map((category, index) => <CategoryCard category={category} index={index} key={category.id} />)}</div>
      {filteredCategories.length === 0 && <div className="empty-state empty-state--compact"><span className="empty-state__index">NO MATCHES</span><h3>No category matched that search.</h3><button className="quiet-button" type="button" onClick={clearFilters}>Reset filters</button></div>}
    </>}
  </>;
}
