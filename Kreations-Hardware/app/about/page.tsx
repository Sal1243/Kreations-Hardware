import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Compass, Layers3, MessageSquareText } from "lucide-react";
import { getSiteContent } from "@/lib/repository";
import { Eyebrow, SectionHeading, TextLink } from "@/components/Ui";
import { Reveal } from "@/components/MotionSystem";
import { CategoryCard } from "@/components/CategoryCard";

export const metadata: Metadata = { title: "About Us", description: "Learn about Kreations Hardware, a premium wholesale digital showroom for architectural and furniture hardware." };

const principles = [
  { number: "01", icon: Compass, title: "A considered point of view", copy: "Product discovery begins with context: the room, the material and the way a detail will be used." },
  { number: "02", icon: Layers3, title: "A broad hardware lens", copy: "From architectural and door hardware to furniture fittings, accessories, smart locks and glass fittings." },
  { number: "03", icon: MessageSquareText, title: "A conversation, not a checkout", copy: "We help trade and project customers make enquiries, request quotations and access verified product information." },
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
      <div className="container about-intro__grid"><div className="about-intro__label"><Eyebrow>Who we are</Eyebrow><span>01 / THE PRACTICE</span></div><Reveal className="about-intro__copy"><p className="large-copy">Kreations Hardware is a <em>professional wholesale supplier</em> showcasing architectural hardware, furniture fittings, furniture accessories, door hardware, smart locks and glass fittings.</p><p>{content.settings.aboutIntroduction}</p><div className="about-intro__actions"><Link className="button button--dark" href="/products">Explore the portfolio <ArrowUpRight size={16} /></Link><TextLink href="/wholesale">How wholesale enquiries work</TextLink></div></Reveal></div>
    </section>

    <section className="about-values section-pad section-pad--dark">
      <div className="container"><SectionHeading eyebrow="What guides us" title={<>A more thoughtful<br /><em>kind of hardware.</em></>} text="A simple way of working, built around verified information and useful conversations." light />
        <div className="values-grid">{principles.map((item, i) => { const Icon = item.icon; return <Reveal className="value-card" key={item.number} delay={i * 100} as="article"><span className="value-card__number">{item.number}</span><Icon size={23} strokeWidth={1.25} /><h3>{item.title}</h3><p>{item.copy}</p><span className="value-card__rule" /></Reveal>; })}</div>
      </div>
    </section>

    <section className="about-categories section-pad">
      <div className="container"><div className="categories-section__head"><SectionHeading eyebrow="Our portfolio" title={<>A world of details,<br /><em>one place to begin.</em></>} text="The categories below reflect the verified business scope supplied for this project. Individual products and manufacturer information will be added after source material is reviewed." /><Reveal><TextLink href="/brands">Manufacturer directory</TextLink></Reveal></div>
      <div className="category-grid">{content.categories.filter((category) => category.published).slice(0, 3).map((category, i) => <CategoryCard key={category.id} category={category} index={i} />)}</div></div>
    </section>

    <section className="about-note container"><span className="about-note__mark">KH</span><div><Eyebrow>Transparent by design</Eyebrow><h2>Trust starts with<br /><em>what’s confirmed.</em></h2><p>We do not publish unverified product specifications, manufacturer relationships, business history or service commitments. The showroom grows as approved material is added.</p></div><TextLink href="/contact">Ask us a question</TextLink></section>
  </main>;
}
