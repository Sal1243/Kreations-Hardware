import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MotionSystem } from "@/components/MotionSystem";
import { PageTransition } from "@/components/PageTransition";
import { getSiteContent } from "@/lib/repository";
import { getPublicOrigin } from "@/lib/site-url";
import "./globals.css";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const metadataBase = getPublicOrigin(await headers());
  return {
    metadataBase,
    title: { default: "Kreations Hardware — Architectural & Furniture Hardware", template: "%s — Kreations Hardware" },
    description: "View Kreations Hardware’s original 2025–2026 all-brand wholesale catalogue, with its four supplied pages and embedded QR codes preserved.",
    applicationName: "Kreations Hardware",
    openGraph: {
      type: "website",
      title: "Kreations Hardware — Create A Modern Look For Your Home",
      description: "Open the original four-page all-brand wholesale catalogue for 2025–2026.",
      siteName: "Kreations Hardware",
      images: [{ url: "/images/showroom-hero.jpg", width: 1400, height: 933, alt: "Walnut cabinetry and architectural details" }],
    },
    twitter: { card: "summary_large_image", title: "Kreations Hardware", description: "The original 2025–2026 all-brand wholesale catalogue." },
  };
}

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#191916" };

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const content = await getSiteContent();
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Kreations Hardware",
    description: "Wholesale business sharing its original 2025–2026 all-brand catalogue.",
    slogan: "Create A Modern Look For Your Home.",
    ...(content.settings.email ? { email: content.settings.email } : {}),
    ...(content.settings.phone ? { telephone: content.settings.phone } : {}),
    ...(content.settings.address ? { address: { "@type": "PostalAddress", streetAddress: content.settings.address } } : {}),
    ...(content.settings.socialLinks.length ? { sameAs: content.settings.socialLinks.map((item) => item.url) } : {}),
  };
  return <html lang="en">
    <body>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <MotionSystem>
        <SiteHeader />
        <PageTransition>{children}</PageTransition>
        <SiteFooter settings={content.settings} />
      </MotionSystem>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />
    </body>
  </html>;
}
