import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Compass, Layers3, MessageSquareText } from "lucide-react";
import { Eyebrow, SectionHeading, TextLink } from "@/components/Ui";
import { Reveal } from "@/components/MotionSystem";

export const metadata: Metadata = { title: "About Us", description: "The original Kreations Hardware 2025–2026 all-brand wholesale catalogue, preserved in its supplied four-page Markdown format." };

const principles = [
  { number: "01", icon: Compass, title: "A source kept intact", copy: "The uploaded Markdown file and its four full-page images remain exactly as supplied." },
  { number: "02", icon: Layers3, title: "One all-brand collection", copy: "Brand marks, product information and QR codes stay within the original page artwork." },
  { number: "03", icon: MessageSquareText, title: "A conversation, not a checkout", copy: "For questions beyond the supplied pages, trade and project customers can contact the team." },
];

export default function AboutPage() {
  return <main id="main-content" className="page-shell">
    <section className="page-hero page-hero--editorial">
      <div className="page-hero__top container"><Eyebrow>About Kreations Hardware</Eyebrow><span className="page-hero__number">A WHOLESALE SHOWROOM · 01</span></div>
      <div className="container page-hero__body"><h1>An eye for<br /><em>the unseen.</em></h1><div className="page-hero__aside"><span className="page-hero__line" /><p>We believe the smallest detail can change the way a space feels.</p></div></div>
      <div className="page-hero__image"><Image src="/images/architectural-interior.jpg" alt="Illustrative oak wardrobe and interior" fill priority sizes="100vw" /></div>
      <div className="page-hero__image-caption container"><span>ILLUSTRATIVE ARCHITECTURAL ENVIRONMENT</span><span>01—04</span></div>
    </section>

    <section className="about-intro section-pad">
      <div className="container about-intro__grid"><div className="about-intro__label"><Eyebrow>Who we are</Eyebrow><span>01 / THE PRACTICE</span></div><Reveal className="about-intro__copy"><p className="large-copy">Kreations Hardware presents one <em>all-brand wholesale collection</em> for 2025–2026.</p><p>The supplied Markdown file contains four original page images. The artwork, brand marks and QR codes are displayed as provided; QR codes have not been decoded or extracted into separate links.</p><div className="about-intro__actions"><Link className="button button--dark" href="/catalogues">Open the original catalogue <ArrowUpRight size={16} /></Link><TextLink href="/wholesale">How wholesale enquiries work</TextLink></div></Reveal></div>
    </section>

    <section className="about-values section-pad section-pad--dark">
      <div className="container"><SectionHeading eyebrow="What guides us" title={<>A source, carefully<br /><em>kept whole.</em></>} text="The original pages stay together, with clear boundaries around what has and has not been verified." light />
        <div className="values-grid">{principles.map((item, i) => { const Icon = item.icon; return <Reveal className="value-card" key={item.number} delay={i * 100} as="article"><span className="value-card__number">{item.number}</span><Icon size={23} strokeWidth={1.25} /><h3>{item.title}</h3><p>{item.copy}</p><span className="value-card__rule" /></Reveal>; })}</div>
      </div>
    </section>

    <section className="about-categories section-pad">
      <div className="container"><div className="categories-section__head"><SectionHeading eyebrow="The supplied catalogue" title={<>One source.<br /><em>Four original pages.</em></>} text="View every full-page image or download the exact Markdown file provided." /><Reveal delay={120}><TextLink href="/catalogues">Open the original pages</TextLink></Reveal></div></div>
    </section>

    <section className="about-note container"><span className="about-note__mark">KH</span><div><Eyebrow>Transparent by design</Eyebrow><h2>Trust starts with<br /><em>what’s confirmed.</em></h2><p>The source Markdown and embedded page images are preserved byte-for-byte. QR codes remain embedded in the supplied artwork and have not been decoded or turned into separate links.</p></div><TextLink href="/contact">Ask us a question</TextLink></section>
  </main>;
}
