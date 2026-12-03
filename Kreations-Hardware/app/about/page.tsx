import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Compass, Layers3, MessageSquareText } from "lucide-react";
import { getSiteContent } from "@/lib/repository";
import { Eyebrow, SectionHeading, TextLink } from "@/components/Ui";
import { Reveal } from "@/components/MotionSystem";

export const metadata: Metadata = { title: "About Us", description: "Learn about Kreations Hardware, a premium wholesale showroom with a library of individually named catalogue PDFs." };

const principles = [
  { number: "01", icon: Compass, title: "A considered point of view", copy: "Catalogue discovery begins with context: the room, the material and the way a detail will be used." },
  { number: "02", icon: Layers3, title: "A broad hardware lens", copy: "Explore catalogues covering architectural and door hardware, furniture fittings, accessories, smart locks and glass fittings." },
  { number: "03", icon: MessageSquareText, title: "A conversation, not a checkout", copy: "We help trade and project customers make enquiries, request quotations and access verified catalogue information." },
];

export default async function AboutPage() {
  const content = await getSiteContent();
  return <main id="main-content" className="page-shell">
    <section className="page-hero page-hero--editorial">
      <div className="page-hero__top container"><Eyebrow>About Kreations Hardware</Eyebrow><span className="page-hero__number">A WHOLESALE SHOWROOM · 01</span></div>
      <div className="container page-hero__body"><h1>An eye for<br /><em>the unseen.</em></h1><div className="page-hero__aside"><span className="page-hero__line" /><p>We believe the smallest detail can change the way a space feels.</p></div></div>
      <div className="page-hero__image"><Image src="/images/architectural-interior.jpg" alt="Oak wardrobe and furniture details in an architectural interior" fill priority sizes="100vw" /></div>
      <div className="page-hero__image-caption container"><span>ILLUSTRATIVE ARCHITECTURAL ENVIRONMENT</span><span>01—04</span></div>
    </section>

    <section className="about-intro section-pad">
      <div className="container about-intro__grid"><div className="about-intro__label"><Eyebrow>Who we are</Eyebrow><span>01 / THE PRACTICE</span></div><Reveal className="about-intro__copy"><p className="large-copy">Kreations Hardware is a <em>professional wholesale supplier</em> sharing clearly named catalogues for architectural hardware, furniture fittings, accessories, door hardware, smart locks and glass fittings.</p><p>{content.settings.aboutIntroduction}</p><div className="about-intro__actions"><Link className="button button--dark" href="/catalogues">Browse PDF catalogues <ArrowUpRight size={16} /></Link><TextLink href="/wholesale">How wholesale enquiries work</TextLink></div></Reveal></div>
    </section>

    <section className="about-values section-pad section-pad--dark">
      <div className="container"><SectionHeading eyebrow="What guides us" title={<>A more thoughtful<br /><em>kind of hardware.</em></>} text="A simple way of working, built around verified information and useful conversations." light />
        <div className="values-grid">{principles.map((item, i) => { const Icon = item.icon; return <Reveal className="value-card" key={item.number} delay={i * 100} as="article"><span className="value-card__number">{item.number}</span><Icon size={23} strokeWidth={1.25} /><h3>{item.title}</h3><p>{item.copy}</p><span className="value-card__rule" /></Reveal>; })}</div>
      </div>
    </section>

    <section className="about-categories section-pad">
      <div className="container"><div className="categories-section__head"><SectionHeading eyebrow="The catalogue library" title={<>Each PDF, clearly named.<br /><em>Easy to download.</em></>} text="Browse the separate documents, open a preview and download the individual catalogue you need." /><Reveal delay={120}><TextLink href="/catalogues">Open the PDF library</TextLink></Reveal></div></div>
    </section>

    <section className="about-note container"><span className="about-note__mark">KH</span><div><Eyebrow>Transparent by design</Eyebrow><h2>Trust starts with<br /><em>what’s confirmed.</em></h2><p>Catalogue titles and editions are checked against the supplied directory and source files where possible. A missing QR rescan is clearly marked, and no replacement link is guessed.</p></div><TextLink href="/contact">Ask us a question</TextLink></section>
  </main>;
}
