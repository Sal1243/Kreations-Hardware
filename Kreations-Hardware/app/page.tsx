import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, MoveUpRight } from "lucide-react";
import { getSiteContent } from "@/lib/repository";
import { Eyebrow, TextLink } from "@/components/Ui";
import { Reveal } from "@/components/MotionSystem";
import { LazyHardwareViewer } from "@/components/LazyHardwareViewer";
import { ScrollStory } from "@/components/ScrollStory";
import { WelcomeIntro } from "@/components/WelcomeIntro";
import { WhatsAppLink } from "@/components/WhatsAppLink";

export default async function HomePage() {
  const content = await getSiteContent();
  return <main id="main-content" className="home-page">
    <WelcomeIntro />
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__background" />
      <div className="hero__overlay" />
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__top container"><span>ARCHITECTURAL & FURNITURE HARDWARE</span><span>TRADE · PROJECT · WHOLESALE</span></div>
      <span className="hero__art-note">ILLUSTRATIVE ENVIRONMENT ART</span>
      <div className="hero__content container">
        <div className="hero__copy">
          <Eyebrow light>Details that shape a space</Eyebrow>
          <h1 id="hero-title">Hardware<br /><em>with intent.</em></h1>
          <p>{content.settings.homepageIntroduction}</p>
          <div className="hero__actions"><Link className="button button--light" href="/catalogues">View wholesale catalogue <ArrowUpRight size={16} /></Link><Link className="hero__text-link" href="/wholesale">For trade & project teams <MoveUpRight size={15} /></Link></div>
        </div>
        <div className="hero__side-note"><span className="hero__side-rule" /><span>01<br />A modern look<br />starts here.</span></div>
      </div>
      <div className="hero__bottom container"><span>{content.settings.tagline || "CREATE A MODERN LOOK FOR YOUR HOME."}</span><Link href="#the-detail">SCROLL TO DISCOVER <ArrowDown size={13} /></Link><span className="hero__counter">01 / 04</span></div>
      <div className="hero__vertical">KREATIONS HARDWARE · CHAPTER 01</div>
    </section>

    <section className="intro-section section-pad" id="the-detail">
      <div className="intro-section__head container">
        <Reveal><Eyebrow><i /> AN EYE FOR THE DETAIL</Eyebrow></Reveal>
        <Reveal delay={80}><p className="intro-section__statement">The things we touch<br />make a space <em>feel like ours.</em></p></Reveal>
      </div>
      <div className="intro-section__grid container">
        <div className="intro-section__index"><span>01 — OUR POINT OF VIEW</span><span className="index-line" /></div>
        <Reveal className="intro-section__copy" delay={100}>
          <h2>Hardware is the quiet language of a room.</h2>
          <p>Kreations Hardware presents one all-brand wholesale collection for 2025–2026. The original pages keep the supplied product information and QR codes together; contact us about questions that need confirmation.</p>
          <TextLink href="/about">A little about us</TextLink>
        </Reveal>
        <Reveal className="intro-section__image-wrap" delay={150}>
          <div className="intro-section__image"><Image src="/images/material-study.jpg" alt="A study of brass, dark metal, wood and stone finishes" fill sizes="(max-width: 760px) 100vw, 42vw" /></div>
          <span className="image-caption"><i /> ILLUSTRATIVE MATERIAL STUDY <span>01.1</span></span>
        </Reveal>
      </div>
    </section>

    <ScrollStory />

    <section className="material-lab section-pad section-pad--dark">
      <div className="material-lab__grid container">
        <div className="material-lab__copy">
          <Reveal><Eyebrow light><i /> A STUDY IN MATERIAL</Eyebrow></Reveal>
          <Reveal delay={90}><h2>Precision<br />you can <em>feel.</em></h2></Reveal>
          <Reveal delay={150}><p>Explore an illustrative 3D material study. Turn it, change the finish and notice how light reveals the smallest differences.</p><span className="material-lab__disclaimer">Illustrative visualization only — not a specific product or specification.</span><TextLink href="/catalogues" light>View wholesale catalogue</TextLink></Reveal>
          <div className="material-lab__index"><span>02 / 04</span><span>FINISH IS A FEELING</span></div>
        </div>
        <Reveal className="material-lab__viewer" delay={100}><LazyHardwareViewer /></Reveal>
      </div>
    </section>

    <section className="brand-section section-pad">
      <div className="container brand-section__inner">
        <div className="brand-section__lead"><Eyebrow>Wholesale catalogue</Eyebrow><h2>All brands.<br /><em>One collection.</em></h2><p>Explore the 2025–2026 wholesale price-list collection, with brochures and product catalogues represented in the original pages.</p><TextLink href="/catalogues">Open the catalogue</TextLink></div>
        <div className="brand-section__panel">
          <span className="brand-section__panel-label">ALL-BRAND COLLECTION <span>2025–2026</span></span>
          <div className="brand-section__empty"><span className="brand-section__orbit">04</span><p>One four-page catalogue. The original brand QR codes stay embedded in the artwork.</p></div>
          <div className="brand-section__panel-foot"><span>ONLY WHOLESALE · ORIGINAL PAGES</span><span className="status-dot" /></div>
        </div>
      </div>
    </section>

    <section className="wholesale-band">
      <div className="wholesale-band__image"><Image src="/images/architectural-interior.jpg" alt="Warm architectural wardrobe interior with oak joinery" fill sizes="100vw" /></div>
      <div className="wholesale-band__shade" />
      <div className="wholesale-band__content container">
        <Reveal><Eyebrow light><i /> FOR TRADE & PROJECTS</Eyebrow><h2>Good partnerships<br /><em>begin with a brief.</em></h2><p>Tell us what you are working on. Our team can help you navigate the supplied catalogue pages and discuss questions that need a follow-up.</p><Link className="button button--light" href="/wholesale">Start a wholesale enquiry <ArrowUpRight size={16} /></Link></Reveal>
        <span className="wholesale-band__stamp">A WHOLESALE<br />SHOWROOM<br /><i>KH</i></span>
      </div>
    </section>

    <section className="resources-section section-pad">
      <div className="container resources-section__inner">
        <div><Eyebrow>One source for product details</Eyebrow><h2>Good decisions<br /><em>start here.</em></h2><p>Open the supplied all-brand wholesale collection. Its original four pages preserve the artwork, brand logos, product information and QR codes exactly as provided.</p><TextLink href="/catalogues">View the original pages</TextLink></div>
        <Link className="resource-card" href="/catalogues" aria-label="Open the original all-brand wholesale catalogue">
          <div className="resource-card__cover"><Image src="/images/kh-wholesale-catalogue-page-01.png" alt="Original KH all-brand wholesale catalogue cover" fill sizes="(max-width: 760px) 100vw, 42vw" /><span className="resource-card__cover-label">KH WHOLESALE<br />ALL BRANDS · 2025–2026</span></div>
          <div className="resource-card__footer"><span><b>All-brand wholesale catalogue</b><small>Original supplied Markdown · 4 pages</small></span><span aria-hidden="true"><ArrowUpRight size={18} /></span></div>
          <span className="resource-card__note">ONLY WHOLESALE</span>
        </Link>
      </div>
    </section>

    <section className="home-contact section-pad section-pad--dark">
      <div className="container home-contact__inner">
        <div><Eyebrow light><i /> LET’S TALK DETAILS</Eyebrow><h2>What are you<br /><em>working on?</em></h2></div>
        <div className="home-contact__actions"><p>Share a catalogue title, project brief or wholesale question. We’ll take it from there.</p><Link className="button button--light" href="/contact">Start a conversation <ArrowUpRight size={16} /></Link><WhatsAppLink number={content.settings.whatsappNumber} className="home-contact__whatsapp" /></div>
      </div>
      <div className="home-contact__watermark" aria-hidden="true">KH</div>
    </section>
  </main>;
}
