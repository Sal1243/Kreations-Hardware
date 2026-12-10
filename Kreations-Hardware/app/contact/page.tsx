import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { getSiteContent } from "@/lib/repository";
import { Eyebrow } from "@/components/Ui";
import { EnquiryForm } from "@/components/EnquiryForm";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { safeExternalUrl } from "@/lib/utils";

export const metadata: Metadata = { title: "Contact Us", description: "Contact Kreations Hardware about the supplied wholesale catalogue, projects or quotation requests." };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ interest?: string }> }) {
  const [content, query] = await Promise.all([getSiteContent(), searchParams]);
  const settings = content.settings;
  const interest = query.interest ? decodeURIComponent(query.interest) : "";
  return <main id="main-content" className="page-shell contact-page">
    <section className="contact-hero"><div className="contact-hero__grid" /><div className="container"><div className="contact-hero__top"><Eyebrow light><i /> CONTACT / 05</Eyebrow><span>LET’S TALK DETAILS</span></div><h1>A good brief<br /><em>starts here.</em></h1><div className="contact-hero__foot"><p>Tell us what you’re looking for. We’ll help you find the right next step.</p><span>WHOLESALE · CATALOGUE · PROJECT</span></div></div></section>
    <section className="contact-main section-pad"><div className="container contact-main__grid"><div className="contact-details"><Eyebrow>Reach the team</Eyebrow><h2>Make a<br /><em>connection.</em></h2><p>For a question about the supplied catalogue, a wholesale enquiry or a project conversation, send us a note.</p>
      <div className="contact-detail-list">
        <div className="contact-detail"><span><Mail size={17} /></span><div><small>EMAIL</small>{settings.email ? <a href={`mailto:${settings.email}`}>{settings.email}</a> : <b>To be confirmed</b>}</div></div>
        <div className="contact-detail"><span><Phone size={17} /></span><div><small>PHONE</small>{settings.phone ? <a href={`tel:${settings.phone.replace(/[^+\d]/g, "")}`}>{settings.phone}</a> : <b>To be confirmed</b>}</div></div>
        <div className="contact-detail"><span><MapPin size={17} /></span><div><small>BUSINESS ADDRESS</small><b>{settings.address || "To be confirmed"}</b></div></div>
      </div>
      <div className="contact-socials"><span className="contact-socials__label">SOCIAL</span>{settings.socialLinks?.length ? settings.socialLinks.map((item) => { const url = safeExternalUrl(item.url); return url && <a key={url} href={url} target="_blank" rel="noreferrer">{item.label}<ArrowUpRight size={14} /></a>; }) : <p>Verified social links will be added when supplied.</p>}</div>
      <WhatsAppLink number={settings.whatsappNumber} className="contact-whatsapp" />
      {settings.address && <a className="map-link" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.address)}`} target="_blank" rel="noreferrer">Open address in Google Maps <ArrowUpRight size={14} /></a>}
      <div className="contact-legal-note"><span>BUSINESS DETAILS</span><p>Legal registered name: <b>{settings.legalName || "to be confirmed"}</b></p><p>We do not publish business hours or map pins until verified.</p></div>
    </div>
    <div className="contact-form-wrap"><div className="contact-form-wrap__head"><span>ENQUIRY FORM</span><span>01—04</span></div><EnquiryForm type="contact" initialProduct={interest} submitLabel="Send message" /></div>
    </div></section>
  </main>;
}
