import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Search } from "lucide-react";
import { getSiteContent } from "@/lib/repository";
import { Eyebrow } from "@/components/Ui";
import { CatalogueBrowser } from "@/components/CatalogueBrowser";

export const metadata: Metadata = { title: "Catalogues & Resources", description: "Browse verified product catalogues, PDFs and technical resources from Kreations Hardware." };

export default async function CataloguesPage() {
  const content = await getSiteContent();
  const catalogues = content.catalogues.filter((item) => item.published);
  return <main id="main-content" className="page-shell catalogue-page">
    <section className="resource-hero"><div className="resource-hero__grid" /><div className="container"><div className="resource-hero__top"><Eyebrow light><i /> RESOURCE LIBRARY / 04</Eyebrow><span>DOCUMENTS, CAREFULLY SOURCED</span></div><div className="resource-hero__body"><h1>A library for<br /><em>better decisions.</em></h1><p>Verified catalogues, product information and technical documents — organised for the people who specify and make.</p></div><div className="resource-hero__foot"><span><BookOpen size={14} /> DIGITAL CATALOGUE INDEX</span><span>PREVIEW · DOWNLOAD · ENQUIRE</span></div></div></section>
    <section className="catalogue-library section-pad"><div className="container"><div className="catalogue-library__tools"><div><Eyebrow>Resource index</Eyebrow><h2>Material that<br /><em>moves work forward.</em></h2></div><span className="catalogue-library__filters"><Search size={16} /> {catalogues.length ? `${catalogues.length} verified resource${catalogues.length === 1 ? "" : "s"}` : "Awaiting verified source PDFs"}</span></div>
      {catalogues.length ? <CatalogueBrowser catalogues={catalogues} brands={content.brands.filter((item) => item.published)} categories={content.categories.filter((item) => item.published)} /> : <div className="catalogue-empty"><div className="catalogue-empty__cover"><span className="catalogue-empty__ring" /><span className="catalogue-empty__center">KH</span><span className="catalogue-empty__label">TECHNICAL<br />LIBRARY</span></div><div className="catalogue-empty__copy"><span className="eyebrow">A library in the making</span><h3>Only the right<br /><em>information belongs here.</em></h3><p>The source PDF and catalogue destinations referenced in the project brief were not available in the workspace. To avoid broken links or unverified manufacturer assets, no documents have been published yet.</p><Link className="button button--dark" href="/contact?interest=Catalogues%20and%20technical%20resources">Request a catalogue <ArrowUpRight size={16} /></Link></div></div>}
    </div></section>
  </main>;
}
