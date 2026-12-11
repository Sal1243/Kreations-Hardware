import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDownToLine, ScanLine } from "lucide-react";
import { Eyebrow } from "@/components/Ui";
import { masterCatalogue } from "@/lib/catalogue-library";

export const metadata: Metadata = {
  title: "All-Branded Hardware Products | Wholesale Catalogue",
  description: "Kreations Hardware wholesale price-list collection for 2025–2026, with the original catalogue pages and QR codes preserved.",
};

export default function CataloguesPage() {
  return <main id="main-content" className="page-shell catalogue-page">
    <section className="resource-hero catalogue-library-hero"><div className="resource-hero__grid" /><div className="container"><div className="resource-hero__top"><Eyebrow light><i /> WHOLESALE CATALOGUE / 2025–2026</Eyebrow><span>ALL BRANDED HARDWARE PRODUCTS</span></div><div className="resource-hero__body"><h1>All-Branded<br /><em>Hardware Products.</em></h1><p>Price List Collections 2025–2026 · Only Wholesale. Scan or tap the QR codes in the original pages to access updated MRP lists, brochures, and product catalogues.</p></div><div className="resource-hero__foot"><span><ScanLine size={14} /> ORIGINAL PAGE ARTWORK &amp; QR CODES PRESERVED</span><span>ONE CATALOGUE · FOUR PAGES</span></div></div></section>
    <section className="wholesale-catalogue section-pad" id={masterCatalogue.id}><div className="container">
      <div className="wholesale-catalogue__intro"><div><Eyebrow>KH WHOLESALE / ALL BRANDS</Eyebrow><h2>One file.<br /><em>Every original page.</em></h2></div><div className="wholesale-catalogue__actions"><p>The full-page artwork, brand marks, product information, and QR codes remain together as supplied. QR codes have not been extracted into separate links.</p><a className="button button--dark" href={masterCatalogue.filePath} download={masterCatalogue.fileName}><ArrowDownToLine size={16} /> Download original catalogue</a><small>Original uploaded file · Markdown (.md)</small></div></div>
      <div className="wholesale-catalogue__pages" id="original-catalogue-pages" aria-label="Original catalogue pages">{masterCatalogue.pages.map((page) => <figure className="wholesale-catalogue__page" id={page === 4 ? "brand-logos" : undefined} key={page}><Image src={`/images/kh-wholesale-catalogue-page-${String(page).padStart(2, "0")}.png`} alt={`Original wholesale catalogue page ${page}`} width={1072} height={1517} unoptimized priority={page === 1} /></figure>)}</div>
    </div></section>
  </main>;
}
