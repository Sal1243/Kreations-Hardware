import type { Metadata } from "next";
import { ArrowDownToLine, ArrowUpRight, BookOpen, FileCheck2 } from "lucide-react";
import Link from "next/link";
import { catalogueBrands, catalogueLibrary } from "@/lib/catalogue-library";
import { safeExternalUrl } from "@/lib/utils";
import { Eyebrow } from "@/components/Ui";
import { CatalogueBrowser } from "@/components/CatalogueBrowser";

export const metadata: Metadata = {
  title: "Explore Our Brand Catalogues",
  description: "Discover the latest product collections, brochures and updated price lists from leading international hardware brands.",
};

export default function CataloguesPage() {
  const availableCount = catalogueLibrary.filter((item) => item.linkStatus === "available").length;
  const pendingCount = catalogueLibrary.length - availableCount;
  const masterCatalogueUrl = safeExternalUrl(process.env.MASTER_CATALOGUE_URL);
  return <main id="main-content" className="page-shell catalogue-page">
    <section className="resource-hero catalogue-library-hero"><div className="resource-hero__grid" /><div className="container"><div className="resource-hero__top"><Eyebrow light><i /> THE DOCUMENT LIBRARY / 04</Eyebrow><span>BRANDS · CATALOGUES · PDFS</span></div><div className="resource-hero__body"><h1>Explore Our<br /><em>Brand Catalogues.</em></h1><p>Discover the latest product collections, brochures and updated price lists from leading international hardware brands.</p></div><div className="resource-hero__foot"><span><BookOpen size={14} /> {availableCount} LINKED PDFs · {pendingCount} LINK PENDING</span><span>SEARCH · FILTER · PREVIEW · DOWNLOAD</span></div></div></section>
    <section className="catalogue-library section-pad"><div className="container"><div className="catalogue-library__tools"><div><Eyebrow>Digital catalogue library</Eyebrow><h2>One brand.<br /><em>One clear document.</em></h2></div><div className="catalogue-library__counts"><span><FileCheck2 size={15} /> {availableCount} linked PDFs</span>{pendingCount > 0 && <span>{pendingCount} link pending</span>}{masterCatalogueUrl && <a className="catalogue-library__master-download" href={masterCatalogueUrl} target="_blank" rel="noopener noreferrer"><ArrowDownToLine size={15} /> Download complete catalogue</a>}</div></div>
      <CatalogueBrowser catalogues={catalogueLibrary} brands={catalogueBrands} />
      {pendingCount > 0 && <div className="catalogue-library__footnote"><span>LINK UPDATE IN PROGRESS</span><p>The Kreations Hardware Legs catalogue is listed separately, but its QR link is pending a rescan. No replacement link has been guessed.</p><Link href="/contact?interest=Kreations%20Hardware%20Legs%202025%E2%80%9326">Ask us for this PDF <ArrowUpRight size={14} /></Link></div>}
    </div></section>
  </main>;
}
