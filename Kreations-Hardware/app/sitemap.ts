import { headers } from "next/headers";
import type { MetadataRoute } from "next";
import { getPublicOrigin } from "@/lib/site-url";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = getPublicOrigin(await headers());
  const url = (path: string) => new URL(path, origin).toString();
  const fixed = ["/", "/about", "/brands", "/catalogues", "/wholesale", "/contact"];
  return fixed.map((path) => ({
    url: url(path),
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "/" ? 1 : 0.7,
  }));
}
