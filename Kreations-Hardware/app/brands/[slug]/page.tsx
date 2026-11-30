import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, FileText } from "lucide-react";
import { getSiteContent } from "@/lib/repository";
import { Eyebrow, TextLink } from "@/components/Ui";
import { Reveal } from "@/components/MotionSystem";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const brand = (await getSiteContent()).brands.find((item) => item.slug === slug && item.published);
  return { title: brand?.name ?? "Manufacturer", description: brand?.description ?? "Manufacturer information in the Kreations Hardware directory." };
}

export default async function BrandDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const content = await getSiteContent();
  const brand = content.brands.find((item) => item.slug === slug && item.published);
  if (!brand) notFound();
  const products = content.products.filter((item) => item.brandId === brand.id && item.published);
  const documents = content.catalogues.filter((item) => item.brandId === brand.id && item.published);
  return <main id="main-content" className="brand-detail-page">
    <div className="detail-back container"><Link href="/brands"><ArrowLeft size={15} /> Back to manufacturers</Link><span>MANUFACTURER DIRECTORY / {brand.name.toUpperCase()}</span></div>
    <section className="brand-detail-hero container"><div className="brand-detail-hero__visual"><Image src="/images/material-study.jpg" alt="A neutral material study in warm brass, wood and stone" fill priority sizes="60vw" /><div className="brand-detail-hero__mark">{brand.logoUrl ? <Image src={brand.logoUrl} alt={`${brand.name} logo`} fill sizes="250px" unoptimized /> : <span>{brand.name.slice(0, 1).toUpperCase()}</span>}</div><span className="brand-detail-hero__note">EDITORIAL MATERIAL IMAGE · NOT A BRAND ASSET</span></div><div className="brand-detail-hero__copy"><Eyebrow>Manufacturer information</Eyebrow><h1>{brand.name}</h1><p>{brand.description || "Manufacturer information and product resources are listed here once provided and verified by Kreations Hardware."}</p><div className="brand-detail-hero__actions">{brand.websiteUrl ? <a className="button button--dark" href={brand.websiteUrl} target="_blank" rel="noreferrer">Visit manufacturer site <ArrowUpRight size={16} /></a> : <Link className="button button--dark" href={`/contact?interest=${encodeURIComponent(brand.name)}`}>Enquire about this manufacturer <ArrowUpRight size={16} /></Link>}<small>Listing information only; no partnership or endorsement is implied.</small></div></div></section>
    <section className="brand-detail-content section-pad"><div className="container"><div className="brand-detail-content__head"><div><Eyebrow>Verified resources</Eyebrow><h2>Resources from<br /><em>{brand.name}.</em></h2></div><p>Documents and product listings appear here after the source information and usage rights are confirmed.</p></div>
      {products.length ? <div className="product-grid">{products.map((product) => <Link className="product-card" href={`/products/${product.slug}`} key={product.id}><div className="product-card__image" style={{ backgroundImage: `url('${product.image || "/images/material-study.jpg"}')` }} /><div className="product-card__body"><div><h3>{product.name}</h3><p>{product.summary}</p></div><ArrowUpRight size={16} /></div></Link>)}</div> : documents.length ? <div className="brand-resource-list">{documents.map((doc) => <article key={doc.id}><FileText size={20} /><div><strong>{doc.title}</strong><span>{doc.revision || "Revision not specified"}</span></div><a href={doc.pdfUrl} target="_blank" rel="noreferrer">Open resource <ArrowUpRight size={15} /></a></article>)}</div> : <Reveal className="brand-resource-empty"><span className="brand-resource-empty__icon"><FileText size={22} /></span><div><h3>No verified resources published yet.</h3><p>Contact the team for current product information and documents related to this manufacturer.</p><TextLink href={`/contact?interest=${encodeURIComponent(brand.name)}`}>Request information</TextLink></div></Reveal>}
    </div></section>
  </main>;
}
