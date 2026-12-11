import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Compass, Layers3, MessageSquareText } from "lucide-react";
import { Eyebrow, SectionHeading, TextLink } from "@/components/Ui";
import { Reveal } from "@/components/MotionSystem";
import { getSiteContent } from "@/lib/repository";

export const metadata: Metadata = { title: "About Us", description: "About Kreations Hardware and its four-page 2025–2026 wholesale catalogue PDF." };

const principles = [
  { number: "01", icon: Compass, title: "Original page artwork", copy: "The four supplied catalogue pages are preserved together in one PDF." },
  { number: "02", icon: Layers3, title: "One all-brand collection", copy: "The PDF keeps the supplied page artwork together; this image-based version has no text-search index." },
  { number: "03", icon: MessageSquareText, title: "A conversation, not a checkout", copy: "For questions beyond the supplied pages, trade and project customers can contact the team." },
];

export default async function AboutPage() {
  const { settings } = await getSiteContent();
  return <main id="main-content" className="page-shell">
    <section className="page-hero page-hero--editorial">
      <div className="page-hero__top container"><Eyebrow>About Kreations Hardware</Eyebrow><span className="page-hero__number">A WHOLESALE SHOWROOM · 01</span></div>
      <div className="container page-hero__body"><h1>An eye for<br /><em>the unseen.</em></h1><div className="page-hero__aside"><span className="page-hero__line" /><p>We believe the smallest detail can change the way a space feels.</p></div></div>
      <div className="page-hero__image"><Image src="/images/architectural-interior.jpg" alt="Illustrative oak wardrobe and interior" fill priority sizes="100vw" /></div>
      <div className="page-hero__image-caption container"><span>ILLUSTRATIVE ARCHITECTURAL ENVIRONMENT</span><span>01—04</span></div>
    </section>

    <section className="about-intro section-pad">
      <div className="container about-intro__grid"><div className="about-intro__label"><Eyebrow>Who we are</Eyebrow><span>01 / THE PRACTICE</span></div><Reveal className="about-intro__copy"><p className="large-copy">Kreations Hardware presents one <em>all-brand wholesale collection</em> for 2025–2026.</p><p>The active catalogue is a four-page PDF assembled from the page artwork in the newly supplied catalogue file. Its QR codes remain embedded in the page images; this image-based version is not text searchable.</p><div className="about-intro__actions"><Link className="button button--dark" href="/catalogues#catalogue-pdf">View the catalogue PDF <ArrowUpRight size={16} /></Link><TextLink href="/wholesale">How wholesale enquiries work</TextLink></div></Reveal></div>
    </section>

    <section className="about-values section-pad section-pad--dark">
      <div className="container"><SectionHeading eyebrow="What guides us" title={<>A source, carefully<br /><em>kept whole.</em></>} text="The supplied catalogue pages stay together, with clear boundaries around what has and has not been verified." light />
        <div className="values-grid">{principles.map((item, i) => { const Icon = item.icon; return <Reveal className="value-card" key={item.number} delay={i * 100} as="article"><span className="value-card__number">{item.number}</span><Icon size={23} strokeWidth={1.25} /><h3>{item.title}</h3><p>{item.copy}</p><span className="value-card__rule" /></Reveal>; })}</div>
      </div>
    </section>

    <section className="about-categories section-pad">
      <div className="container"><div className="categories-section__head"><SectionHeading eyebrow="The supplied catalogue" title={<>Four pages.<br /><em>One PDF.</em></>} text="View the page artwork or download the four-page wholesale catalogue." /><Reveal delay={120}><TextLink href="/catalogues#catalogue-pdf">View the catalogue</TextLink></Reveal></div></div>
    </section>

    <section className="about-note container"><span className="about-note__mark">KH</span><div><Eyebrow>Transparent by design</Eyebrow><h2>Trust starts with<br /><em>what’s confirmed.</em></h2><p>The PDF contains the four supplied page images. There is no OCR search index, and QR codes remain embedded in the original artwork instead of becoming separate links.</p>{settings.email && <div className="about-note__email"><span>EMAIL</span><a href={`mailto:${settings.email}`}>{settings.email}</a></div>}</div><TextLink href="/contact">Ask us a question</TextLink></section>
  </main>;
}
