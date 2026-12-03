import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getSiteContent } from "@/lib/repository";
import { catalogueBrands, mergeCatalogueBrands } from "@/lib/catalogue-library";
import { Eyebrow, TextLink } from "@/components/Ui";
import { Reveal } from "@/components/MotionSystem";

export const metadata: Metadata = { title: "Brand Catalogue Directory", description: "Browse the alphabetically ordered hardware brand directory and open each brand’s separately listed PDF catalogues." };

export default async function BrandsPage() {
  const content = await getSiteContent();
  const brands = mergeCatalogueBrands(content.brands);
  const catalogueCountBySlug = new Map(catalogueBrands.map((brand) => [brand.slug, brand.catalogueCount]));
  return <main id="main-content" className="page-shell brands-page">
    <section className="brands-hero"><div className="container"><div className="brands-hero__top"><Eyebrow>THE MAKERS / 03</Eyebrow><span>ALPHABETICAL BRAND DIRECTORY</span></div><div className="brands-hero__body"><h1>Good makers.<br /><em>Clear catalogues.</em></h1><p>Explore brands A–Z, then preview or download their complete catalogue PDFs—never individual product listings.</p></div><div className="brands-hero__line"><span />COMPLETE DOCUMENTS · ONE CLEAR NAME</div></div><div className="brands-hero__image"><Image src="/images/material-study.jpg" alt="Brushed metal and timber material study" fill sizes="100vw" /></div></section>
    <section className="brands-directory section-pad"><div className="container"><div className="brands-directory__header"><div><Eyebrow>Browse alphabetically</Eyebrow><h2>Brand<br /><em>catalogues.</em></h2></div><p>Brand names and marks are shown only from source records. A catalogue listing is informational and does not imply a formal partnership or endorsement.</p></div>
      <div className="brands-grid">{brands.map((brand, i) => <Reveal key={brand.slug} delay={(i % 3) * 55} as="article" className="brand-card"><Link href={`/brands/${brand.slug}`}><div className="brand-card__logo">{brand.logoUrl ? <Image src={brand.logoUrl} alt={`${brand.name} logo`} fill sizes="220px" unoptimized /> : <span className="brand-wordmark">{brand.name}</span>}</div><div className="brand-card__body"><small>BRAND CATALOGUE DIRECTORY</small><h3>{brand.name}</h3><span>{catalogueCountBySlug.get(brand.slug) ?? 0} separate PDFs <ArrowUpRight size={14} /></span></div></Link></Reveal>)}</div>
    </div></section>
    <section className="brand-enquiry-strip"><div className="container"><div><Eyebrow light><i /> SEARCH BY NAME OR BRAND</Eyebrow><h2>Find the right<br /><em>PDF, faster.</em></h2></div><TextLink href="/catalogues" light>Explore the full library</TextLink></div></section>
  </main>;
}
