import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getSiteContent } from "@/lib/repository";
import { Eyebrow, TextLink } from "@/components/Ui";
import { Reveal } from "@/components/MotionSystem";
import { initials } from "@/lib/utils";

export const metadata: Metadata = { title: "Manufacturer Portfolio", description: "Explore the Kreations Hardware manufacturer directory and verified product resources." };

export default async function BrandsPage() {
  const brands = (await getSiteContent()).brands.filter((item) => item.published);
  return <main id="main-content" className="page-shell brands-page">
    <section className="brands-hero"><div className="container"><div className="brands-hero__top"><Eyebrow>THE MAKERS / 03</Eyebrow><span>MANUFACTURER DIRECTORY</span></div><div className="brands-hero__body"><h1>Good makers.<br /><em>Better details.</em></h1><p>A considered directory of manufacturer information and product resources, published only when verified.</p></div><div className="brands-hero__line"><span />COLLABORATION BEGINS WITH CLARITY</div></div><div className="brands-hero__image"><Image src="/images/material-study.jpg" alt="Brushed metal and timber material study" fill sizes="100vw" /></div></section>
    <section className="brands-directory section-pad"><div className="container"><div className="brands-directory__header"><div><Eyebrow>Brand directory</Eyebrow><h2>Manufacturer<br /><em>information.</em></h2></div><p>Brand names and logos are added from approved business source material. A listing here is informational and does not imply a formal partnership or endorsement.</p></div>
      {brands.length ? <div className="brands-grid">{brands.map((brand, i) => <Reveal key={brand.id} delay={(i % 3) * 80} as="article" className="brand-card"><Link href={`/brands/${brand.slug}`}><div className="brand-card__logo">{brand.logoUrl ? <Image src={brand.logoUrl} alt={`${brand.name} logo`} fill sizes="220px" unoptimized /> : <span>{initials(brand.name)}</span>}</div><div className="brand-card__body"><small>MANUFACTURER INFORMATION</small><h3>{brand.name}</h3><span>View portfolio <ArrowUpRight size={14} /></span></div></Link></Reveal>)}</div> : <div className="brands-empty"><div className="brands-empty__left"><span className="brands-empty__grid" /><span className="brands-empty__orb">KH</span><span className="brands-empty__stamp">A VERIFIED<br />INDEX</span></div><div className="brands-empty__right"><span className="eyebrow">A transparent directory</span><h3>Every maker has<br /><em>a story worth verifying.</em></h3><p>The manufacturer source material referenced for this project was not present in the workspace. We have kept the directory ready without inventing brand names, logos or partnership claims.</p><Link className="button button--dark" href="/contact">Request current brand information <ArrowUpRight size={16} /></Link></div></div>}
    </div></section>
    <section className="brand-enquiry-strip"><div className="container"><div><Eyebrow light><i /> ASK FOR THE PORTFOLIO</Eyebrow><h2>Looking for a<br /><em>specific maker?</em></h2></div><TextLink href="/wholesale" light>Tell us what you need</TextLink></div></section>
  </main>;
}
