import type { Metadata } from "next";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/Ui";
import { masterCatalogue } from "@/lib/catalogue-library";

export const metadata: Metadata = {
  title: "KH Wholesale Catalogue | 2025–2026",
  description: "View or download the four-page Kreations Hardware wholesale catalogue PDF for 2025–2026.",
};

export default function CataloguesPage() {
  return <main id="main-content" className="page-shell catalogue-page">
    <section className="resource-hero catalogue-library-hero"><div className="resource-hero__grid" /><div className="container"><div className="resource-hero__top"><Eyebrow light><i /> WHOLESALE CATALOGUE / 2025–2026</Eyebrow><span>KH WHOLESALE · ALL BRANDS</span></div><div className="resource-hero__body"><h1>All brands.<br /><em>One catalogue.</em></h1><p>View or download the newly supplied four-page wholesale catalogue PDF. The original page artwork is preserved, including any QR codes embedded in the pages.</p></div><div className="resource-hero__foot"><span>FOUR ORIGINAL PAGES · ONE PDF</span><span>ONLY WHOLESALE</span></div></div></section>
    <section className="wholesale-catalogue section-pad" id={masterCatalogue.id}><div className="container">
      <div className="wholesale-catalogue__intro"><div><Eyebrow>KH WHOLESALE / 2025–2026</Eyebrow><h2>View the<br /><em>catalogue PDF.</em></h2></div><div className="wholesale-catalogue__actions"><p>This four-page PDF was assembled from the page artwork in the newly supplied catalogue file. QR codes remain part of the page images and are not provided as separate links.</p><a className="button button--dark" href={masterCatalogue.filePath} download={masterCatalogue.fileName}><ArrowDownToLine size={16} /> Download catalogue PDF</a><a className="catalogue-pdf-open" href={masterCatalogue.filePath} target="_blank" rel="noreferrer">Open PDF in a new tab <ArrowUpRight size={15} /></a><small>{masterCatalogue.fileName} · {masterCatalogue.pageCount} pages · {(masterCatalogue.pdfBytes / 1_000_000).toFixed(1)} MB</small></div></div>
      <div className="catalogue-pdf-viewer" id="catalogue-pdf"><object data={masterCatalogue.filePath} type="application/pdf" aria-label="Four-page KH Wholesale Catalogue PDF"><p>Your browser cannot preview this PDF. <a href={masterCatalogue.filePath} download={masterCatalogue.fileName}>Download the catalogue PDF</a>.</p></object></div>
    </div></section>
  </main>;
}
