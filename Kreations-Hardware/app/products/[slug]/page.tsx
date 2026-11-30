import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, FileText } from "lucide-react";
import { getSiteContent } from "@/lib/repository";
import { Eyebrow, TextLink } from "@/components/Ui";
import { Reveal } from "@/components/MotionSystem";
import { LazyHardwareViewer } from "@/components/LazyHardwareViewer";
import { EnquiryForm } from "@/components/EnquiryForm";
import { createWhatsAppHref } from "@/lib/utils";
import { ProductGallery } from "@/components/ProductGallery";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const content = await getSiteContent();
  const item = content.products.find((product) => product.slug === slug && product.published) ?? content.categories.find((category) => category.slug === slug && category.published);
  return { title: item?.name ?? "Product details", description: item ? ("summary" in item ? item.summary : item.description) : "Explore a Kreations Hardware product category." };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const content = await getSiteContent();
  const product = content.products.find((item) => item.slug === slug && item.published);
  const category = content.categories.find((item) => item.slug === slug && item.published);
  if (!product && !category) notFound();
  const title = product?.name ?? category!.name;
  const image = product?.image || category?.image || "/images/material-study.jpg";
  const galleryImages = product ? [product.image, ...product.images].filter((item): item is string => Boolean(item)) : [];
  const brand = product?.brandId ? content.brands.find((item) => item.id === product.brandId) : undefined;
  const relatedProducts = product ? content.products.filter((item) => item.published && item.id !== product.id && item.categoryId === product.categoryId).slice(0, 3) : [];
  const productDocuments = product ? content.catalogues.filter((item) => item.published && ((product.brandId && item.brandId === product.brandId) || item.categoryId === product.categoryId)) : [];
  const whatsapp = createWhatsAppHref(content.settings.whatsappNumber, `Hello Kreations Hardware, I would like to enquire about ${title}.`);
  const enquiryName = product?.name ?? `${title} — product category enquiry`;
  return <main id="main-content" className="detail-page">
    <div className="detail-back container"><Link href="/products"><ArrowLeft size={15} /> Back to portfolio</Link><span>PRODUCT PORTFOLIO / {category?.name ?? "PRODUCT DETAILS"}</span></div>
    <section className="detail-hero container">
      <div className="detail-hero__visual">{product && galleryImages.length ? <ProductGallery images={galleryImages} title={title} /> : <div className="detail-hero__image"><Image src={image} alt={`${title} category in an architectural material study`} fill priority sizes="(max-width: 900px) 100vw, 56vw" /></div>}<span className="detail-hero__image-label">{product?.image ? "PRODUCT IMAGE · BUSINESS APPROVED" : "VISUAL REFERENCE · NOT A PRODUCT PHOTO"}</span><span className="detail-hero__vertical">KREATIONS / DETAILS</span></div>
      <div className="detail-hero__copy"><Eyebrow>{product ? "Verified product listing" : "Portfolio category"}</Eyebrow><h1>{title}</h1><p>{product?.summary || category?.description}</p><div className="detail-hero__actions"><Link className="button button--dark" href={`/contact?interest=${encodeURIComponent(enquiryName)}`}>Enquire about this {product ? "product" : "category"} <ArrowUpRight size={16} /></Link>{whatsapp ? <a className="text-link" href={whatsapp} target="_blank" rel="noreferrer">WhatsApp enquiry <ArrowUpRight size={15} /></a> : <span className="detail-hero__pending">WhatsApp contact details to be confirmed</span>}</div><div className="detail-hero__meta"><span><small>MANUFACTURER</small><b>{brand?.name ?? "Confirm on enquiry"}</b></span><span><small>PRODUCT DETAILS</small><b>Request verified information</b></span></div></div>
    </section>

    <section className="detail-information section-pad"><div className="container detail-information__grid"><div><Eyebrow>Details, on request</Eyebrow><h2>Make a more<br /><em>informed choice.</em></h2><p>Exact options, materials, dimensions and compatibility depend on the selected product. Our team will share verified information for your application.</p><Link className="text-link" href={`/contact?interest=${encodeURIComponent(enquiryName)}`}>Request product information <ArrowUpRight size={15} /></Link></div><div className="detail-specs"><div className="detail-specs__head"><span>VERIFIED PRODUCT INFORMATION</span><span>01—04</span></div>{product?.specifications?.length ? product.specifications.map((spec) => <div className="detail-spec-row" key={spec.label}><span>{spec.label}</span><b>{spec.value}</b></div>) : <div className="detail-spec-empty"><FileText size={19} /><p>Technical specifications and documents will be shared after the exact product is confirmed.</p></div>}<div className="detail-spec-row"><span>Availability</span><b>Confirm with our team</b></div><div className="detail-spec-row"><span>Trade information</span><b>Available by enquiry</b></div></div></div></section>

    {!product && <section className="detail-category-viewer section-pad section-pad--dark"><div className="container detail-category-viewer__grid"><div><Eyebrow light><i /> INTERACTIVE MATERIAL STUDY</Eyebrow><h2>Imagine the<br /><em>right detail.</em></h2><p>This interactive study explores a generic hardware form and finish only. It does not represent a model within this category.</p></div><LazyHardwareViewer /></div></section>}

    {productDocuments.length > 0 && <section className="product-documents"><div className="container product-documents__inner"><div><Eyebrow>Verified product resources</Eyebrow><h2>Read the <em>details.</em></h2></div><div className="product-documents__list">{productDocuments.map((document) => <a key={document.id} href={document.pdfUrl} target="_blank" rel="noreferrer"><span><FileText size={17} /><span><b>{document.title}</b><small>{document.revision || "Manufacturer document"}</small></span></span><ArrowUpRight size={15} /></a>)}</div></div></section>}

    {relatedProducts.length > 0 && <section className="related-products section-pad"><div className="container"><div className="related-categories__top"><span className="eyebrow">Related products</span><TextLink href="/products">Browse all</TextLink></div><div className="product-grid">{relatedProducts.map((item) => <article className="product-card" key={item.id}><Link className="product-card__image" href={`/products/${item.slug}`} style={{ backgroundImage: `url('${item.image || "/images/material-study.jpg"}')` }} aria-label={`View ${item.name}`}><span className="product-card__arrow"><ArrowUpRight size={18} /></span></Link><div className="product-card__body"><div><h2><Link href={`/products/${item.slug}`}>{item.name}</Link></h2><p>{item.summary}</p></div></div></article>)}</div></div></section>}

    <section className="product-enquiry section-pad"><div className="container product-enquiry__grid"><div><Eyebrow>Start a conversation</Eyebrow><h2>Tell us what<br /><em>you’re looking for.</em></h2><p>Share your application, quantity requirement or specification. We’ll respond with confirmed information where available.</p><span className="product-enquiry__promise"><Check size={15} /> No public pricing · No online checkout</span></div><Reveal className="product-enquiry__form"><EnquiryForm type="product" initialProduct={enquiryName} submitLabel="Send product enquiry" compact /></Reveal></div></section>

    <section className="related-categories container"><div className="related-categories__top"><span className="eyebrow">Explore further</span><TextLink href="/products">All categories</TextLink></div><div className="related-categories__links">{content.categories.filter((item) => item.published && item.slug !== slug).slice(0, 4).map((item) => <Link key={item.id} href={`/products/${item.slug}`}>{item.name}<ArrowUpRight size={15} /></Link>)}</div></section>
  </main>;
}
