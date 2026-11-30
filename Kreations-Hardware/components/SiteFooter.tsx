import Link from "next/link";
import { ArrowUpRight, Instagram, Linkedin, Facebook, Youtube } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import type { BusinessSettings, Category } from "@/lib/types";
import { safeExternalUrl } from "@/lib/utils";

const socialIcons: Record<string, typeof Instagram> = { instagram: Instagram, linkedin: Linkedin, facebook: Facebook, youtube: Youtube };

export function SiteFooter({ settings, categories }: { settings: BusinessSettings; categories: Category[] }) {
  const socials = (settings.socialLinks ?? []).map((item) => ({ ...item, url: safeExternalUrl(item.url) })).filter((item) => item.url);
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
          <BrandMark inverse />
          <p className="footer-tagline">{settings.tagline || "Create A Modern Look For Your Home."}</p>
          <p className="footer-legal"><span>Legal registered name</span>{settings.legalName || "To be confirmed"}</p>
        </div>
        <div className="footer-nav-group">
          <span className="footer-label">Discover</span>
          <Link href="/products">Product portfolio</Link>
          <Link href="/brands">Manufacturer portfolio</Link>
          <Link href="/catalogues">Catalogues & resources</Link>
          <Link href="/about">About us</Link>
        </div>
        <div className="footer-nav-group">
          <span className="footer-label">For business</span>
          <Link href="/wholesale">Wholesale enquiries</Link>
          <Link href="/contact">Contact us</Link>
          {categories.slice(0, 3).map((category) => <Link key={category.id} href={`/products/${category.slug}`}>{category.name}</Link>)}
        </div>
        <div className="footer-contact">
          <span className="footer-label">Get in touch</span>
          {settings.email ? <a href={`mailto:${settings.email}`}>{settings.email}</a> : <span className="footer-pending">Email details to be confirmed</span>}
          {settings.phone ? <a href={`tel:${settings.phone.replace(/[^+\d]/g, "")}`}>{settings.phone}</a> : <span className="footer-pending">Phone details to be confirmed</span>}
          {settings.address ? <p>{settings.address}</p> : <span className="footer-pending">Business address to be confirmed</span>}
          {socials.length ? <div className="footer-socials">{socials.map((social) => { const Icon = socialIcons[social.label.toLowerCase()] ?? ArrowUpRight; return <a key={social.url} href={social.url} target="_blank" rel="noreferrer" aria-label={social.label}><Icon size={17} /></a>; })}</div> : <span className="footer-pending footer-pending--social">Social links will appear here when verified</span>}
        </div>
      </div>
      <div className="footer-bottom container"><span>© {new Date().getFullYear()} Kreations Hardware</span><span>Designed around the details.</span><Link href="/admin/login">Admin <ArrowUpRight size={12} /></Link></div>
    </footer>
  );
}
