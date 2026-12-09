import Link from "next/link";
import { ArrowUpRight, Instagram, Linkedin, Facebook, Youtube, MessageCircle } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import type { BusinessSettings } from "@/lib/types";
import { createWhatsAppHref, safeExternalUrl } from "@/lib/utils";

const socialIcons: Record<string, typeof Instagram> = { instagram: Instagram, linkedin: Linkedin, facebook: Facebook, youtube: Youtube };
const officialSocials = [
  { label: "Instagram", url: "https://www.instagram.com/kreationshardware_mumbai/" },
  { label: "Facebook", url: "https://www.facebook.com/people/Kreations-Hardware/61593282624559/" },
];

export function SiteFooter({ settings }: { settings: BusinessSettings }) {
  const socialLinks = new Map<string, { label: string; url: string }>();
  for (const item of [...officialSocials, ...(settings.socialLinks ?? [])]) {
    const url = safeExternalUrl(item.url);
    if (url && !socialLinks.has(url)) socialLinks.set(url, { label: item.label, url });
  }
  const socials = [...socialLinks.values()];
  const whatsappUrl = createWhatsAppHref(settings.whatsappNumber);
  return (
    <footer className="site-footer">
      <div className="footer-top container">
        <div className="footer-callout">
          <span className="eyebrow eyebrow--light">Good work begins with a conversation</span>
          <h2>Let’s make room<br /><em>for better details.</em></h2>
          <Link className="button button--light" href="/wholesale">Start a wholesale enquiry <ArrowUpRight size={16} /></Link>
        </div>
        <div className="footer-art" aria-hidden="true"><span className="footer-art__ring ring-one" /><span className="footer-art__ring ring-two" /><span className="footer-art__line" /><span className="footer-art__dot" /></div>
      </div>
      <div className="footer-main container">
        <div className="footer-brand-column">
          <BrandMark inverse size="footer" />
          <p className="footer-legal"><span>Legal registered name</span>{settings.legalName || "To be confirmed"}</p>
        </div>
        <div className="footer-nav-group">
          <span className="footer-label">Discover</span>
          <Link href="/catalogues">PDF catalogue library</Link>
          <Link href="/brands">Manufacturer directory</Link>
          <Link href="/about">About us</Link>
        </div>
        <div className="footer-nav-group">
          <span className="footer-label">For business</span>
          <Link href="/wholesale">Wholesale enquiries</Link>
          <Link href="/contact">Contact us</Link>
          <Link href="/catalogues">Download catalogues</Link>
        </div>
        <div className="footer-contact">
          <span className="footer-label">Get in touch</span>
          {settings.email ? <a href={`mailto:${settings.email}`}>{settings.email}</a> : <span className="footer-pending">Email details to be confirmed</span>}
          {settings.phone ? <a href={`tel:${settings.phone.replace(/[^+\d]/g, "")}`}>{settings.phone}</a> : <span className="footer-pending">Phone details to be confirmed</span>}
          {settings.address ? <p>{settings.address}</p> : <span className="footer-pending">Business address to be confirmed</span>}
          <div className="footer-socials" aria-label="Social media and messaging links">{socials.map((social) => { const Icon = socialIcons[social.label.toLowerCase()] ?? ArrowUpRight; return <a key={social.url} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.label} title={social.label}><Icon size={17} /></a>; })}{whatsappUrl && <a key="whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp"><MessageCircle size={17} /></a>}</div>
        </div>
      </div>
      <div className="footer-bottom container"><span>© {new Date().getFullYear()} Kreations Hardware</span><span>Designed around the details.</span></div>
    </footer>
  );
}
