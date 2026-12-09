import { headers } from "next/headers";
import type { MetadataRoute } from "next";
import { getSiteContent } from "@/lib/repository";
import { mergeCatalogueBrands } from "@/lib/catalogue-library";
import { getPublicOrigin } from "@/lib/site-url";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = getPublicOrigin(await headers());
  const content = await getSiteContent();
  const url = (path: string) => new URL(path, origin).toString();
  const fixed = ["/", "/about", "/brands", "/catalogues", "/wholesale", "/contact"];
  const brands = mergeCatalogueBrands(content.brands);
  return [
    ...fixed.map((path) => ({ url: url(path), lastModified: new Date(), changeFrequency: "monthly" as const, priority: path === "/" ? 1 : 0.7 })),
    ...brands.map((item) => ({ url: url(`/brands/${item.slug}`), lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}
