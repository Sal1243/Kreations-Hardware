import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getSiteContent } from "@/lib/repository";
import { catalogueLibrary, mergeCatalogueBrands } from "@/lib/catalogue-library";
import { Eyebrow } from "@/components/Ui";
import { CatalogueCard } from "@/components/CatalogueCard";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const content = await getSiteContent();
  const brand = mergeCatalogueBrands(content.brands).find((item) => item.slug === slug);
  return { title: brand?.name ? `${brand.name} Catalogues` : "Brand Catalogues", description: brand ? `Preview and download the separately listed PDF catalogues for ${brand.name}.` : "Browse hardware brand catalogue PDFs in the Kreations Hardware directory." };
}

export default async function BrandDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const content = await getSiteContent();
  const brand = mergeCatalogueBrands(content.brands).find((item) => item.slug === slug);
  if (!brand) notFound();
  const documents = catalogueLibrary.filter((item) => item.brandSlug === brand.slug);
  return <main id="main-content" className="brand-detail-page">
    <div className="detail-back container"><Link href="/brands"><ArrowLeft size={15} /> Back to brands A–Z</Link><span>BRAND CATALOGUE DIRECTORY / {brand.name.toUpperCase()}</span></div>
    <section className="brand-detail-hero container"><div className="brand-detail-hero__visual"><Image src="/images/material-study.jpg" alt="Illustrative neutral material study in warm brass, wood and stone" fill priority sizes="60vw" /><div className="brand-detail-hero__mark">{brand.logoUrl ? <Image src={brand.logoUrl} alt={`${brand.name} logo`} fill sizes="250px" unoptimized /> : <span className="brand-detail-wordmark">{brand.name}</span>}</div><span className="brand-detail-hero__note">ILLUSTRATIVE MATERIAL ART · NOT A BRAND LOGO</span></div><div className="brand-detail-hero__copy"><Eyebrow>Complete PDF documents</Eyebrow><h1>{brand.name}</h1><p>{documents.length} separately listed {documents.length === 1 ? "catalogue PDF" : "catalogue PDFs"}. Open a preview in a new tab or download the complete document from Google Drive.</p><div className="brand-detail-hero__actions"><Link className="button button--dark" href="/catalogues#full-catalogue-library">Browse all catalogues <ArrowUpRight size={16} /></Link><small>Informational brand listing; no partnership or endorsement is implied.</small></div></div></section>
    <section className="brand-detail-content section-pad"><div className="container"><div className="brand-detail-content__head"><div><Eyebrow>Separate documents · {documents.length}</Eyebrow><h2>PDF catalogues<br /><em>from {brand.name}.</em></h2></div><p>Each card represents one complete source document. Catalogue names and editions follow the supplied directory; the PDFs remain hosted in Google Drive.</p></div>
      {documents.length ? <div className="catalogue-grid">{documents.map((doc, index) => <CatalogueCard key={doc.id} catalogue={doc} index={index} />)}</div> : <div className="brand-resource-empty"><span className="brand-resource-empty__icon"><ArrowUpRight size={21} /></span><div><h3>No PDF links listed yet.</h3><p>Ask the team for the current complete document for this brand.</p><Link className="text-link" href={`/contact?interest=${encodeURIComponent(brand.name)}`}>Request a catalogue</Link></div></div>}
    </div></section>
  </main>;
}
