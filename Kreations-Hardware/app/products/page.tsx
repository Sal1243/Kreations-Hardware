import type { Metadata } from "next";
import { getSiteContent } from "@/lib/repository";
import { Eyebrow } from "@/components/Ui";
import { ProductBrowser } from "@/components/ProductBrowser";

export const metadata: Metadata = { title: "Product Portfolio", description: "Explore Kreations Hardware's verified portfolio categories and product listings. Wholesale enquiries welcome." };

export default async function ProductsPage() {
  const content = await getSiteContent();
  const categories = content.categories.filter((item) => item.published).sort((a, b) => a.sortOrder - b.sortOrder);
  const products = content.products.filter((item) => item.published);
  return <main id="main-content" className="page-shell products-page">
    <section className="catalog-hero"><div className="catalog-hero__texture" /><div className="container"><div className="catalog-hero__top"><Eyebrow>THE PORTFOLIO / 02</Eyebrow><span>DISCOVER BY CATEGORY</span></div><div className="catalog-hero__body"><h1>Hardware for<br /><em>living spaces.</em></h1><div className="catalog-hero__side"><span className="catalog-hero__rule" /><p>A product discovery space for architects, makers and trade professionals.</p></div></div><div className="catalog-hero__foot"><span>{categories.length.toString().padStart(2, "0")} PORTFOLIO CATEGORIES</span><span>PRODUCT DETAILS CONFIRMED ON ENQUIRY</span></div></div></section>
    <section className="product-catalog section-pad"><div className="container"><div className="product-catalog__intro"><div><Eyebrow>Product discovery</Eyebrow><h2>Find your<br /><em>starting point.</em></h2></div><p>Filter approved product listings, or begin with the business categories below. We do not publish pricing or unconfirmed specifications; use the enquiry form for current product information.</p></div><ProductBrowser categories={categories} products={products} brands={content.brands.filter((item) => item.published)} /></div></section>
  </main>;
}
