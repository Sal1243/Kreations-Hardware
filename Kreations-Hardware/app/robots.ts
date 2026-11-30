import { headers } from "next/headers";
import type { MetadataRoute } from "next";
import { getPublicOrigin } from "@/lib/site-url";

export const dynamic = "force-dynamic";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const origin = getPublicOrigin(await headers());
  return { rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] }, sitemap: new URL("/sitemap.xml", origin).toString() };
}
