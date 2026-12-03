import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, FileCheck2, MessagesSquare } from "lucide-react";
import { getSiteContent } from "@/lib/repository";
import { Eyebrow } from "@/components/Ui";
import { Reveal } from "@/components/MotionSystem";
import { EnquiryForm } from "@/components/EnquiryForm";
import { WhatsAppLink } from "@/components/WhatsAppLink";

export const metadata: Metadata = { title: "Wholesale & Project Enquiries", description: "Start a wholesale, project or quotation enquiry with Kreations Hardware." };

const steps = [
  { n: "01", Icon: MessagesSquare, title: "Tell us what you need", text: "Share a catalogue title, hardware range, application, quantities or project context." },
  { n: "02", Icon: BriefcaseBusiness, title: "We review the brief", text: "The team checks the request against available catalogues and verified manufacturer information." },
  { n: "03", Icon: FileCheck2, title: "Receive the right details", text: "Where available, we respond with a named catalogue PDF, manufacturer information or a quotation discussion." },
];

export default async function WholesalePage({ searchParams }: { searchParams: Promise<{ interest?: string }> }) {
  const [content, query] = await Promise.all([getSiteContent(), searchParams]);
  const interest = query.interest ? decodeURIComponent(query.interest) : "";
  return <main id="main-content" className="page-shell wholesale-page">
    <section className="wholesale-hero"><div className="wholesale-hero__background" /><div className="wholesale-hero__shade" /><div className="container wholesale-hero__inner"><div className="wholesale-hero__top"><Eyebrow light><i /> FOR THE TRADE</Eyebrow><span>WHOLESALE · PROJECTS · QUOTATIONS</span></div><h1>Built around<br /><em>your brief.</em></h1><div className="wholesale-hero__bottom"><p>A dedicated starting point for architects, interior studios, furniture makers, contractors and trade buyers.</p><span>NO ONLINE PRICING<br />NO CHECKOUT<br />JUST A BETTER CONVERSATION</span></div></div></section>
    <section className="wholesale-intro section-pad"><div className="container wholesale-intro__grid"><div><Eyebrow>Trade & project support</Eyebrow><h2>From catalogue<br /><em>to the next step.</em></h2></div><div><p>We are a wholesale hardware supplier with a named PDF catalogue library. Use this space to share a requirement, request a quote or ask for verified technical information. Pricing, availability, delivery and compatibility are confirmed directly — never assumed on the website.</p><div className="wholesale-intro__assurance"><span className="status-dot" /> ENQUIRIES ARE REVIEWED BY THE BUSINESS TEAM</div></div></div></section>
    <section className="wholesale-steps section-pad section-pad--dark"><div className="container"><div className="wholesale-steps__head"><Eyebrow light><i /> A CLEAR PROCESS</Eyebrow><h2>How a good enquiry<br /><em>moves forward.</em></h2></div><div className="wholesale-steps__grid">{steps.map((step, i) => { const Icon = step.Icon; return <Reveal className="wholesale-step" delay={i * 100} key={step.n} as="article"><span className="wholesale-step__number">{step.n}</span><Icon size={22} strokeWidth={1.35} /><h3>{step.title}</h3><p>{step.text}</p></Reveal>; })}</div></div></section>
    <section className="wholesale-form-section section-pad"><div className="container wholesale-form-grid"><div><Eyebrow>Request a quotation</Eyebrow><h2>Give us the<br /><em>full picture.</em></h2><p>Let us know the catalogue or hardware range, your business context, quantity requirement and anything else that will help us respond usefully.</p><div className="wholesale-form-note"><span>WHAT HAPPENS NEXT</span><p>Your enquiry is recorded for the business team. If email notifications are configured, the team is alerted automatically.</p></div><WhatsAppLink number={content.settings.whatsappNumber} className="wholesale-whatsapp" /></div><Reveal className="wholesale-form-card"><div className="wholesale-form-card__head"><span>WHOLESALE / QUOTATION REQUEST</span><span>01—04</span></div><EnquiryForm type="wholesale" allowEnquiryTypeSelection initialProduct={interest} submitLabel="Send enquiry" /></Reveal></div></section>
    <section className="wholesale-last"><div className="container"><span>READY WHEN YOU ARE</span><Link href="/contact">Contact Kreations Hardware <ArrowUpRight size={15} /></Link></div></section>
  </main>;
}
