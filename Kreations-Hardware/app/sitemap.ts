import { headers } from "next/headers";
import type { MetadataRoute } from "next";
import { getSiteContent } from "@/lib/repository";
import { getPublicOrigin } from "@/lib/site-url";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = getPublicOrigin(await headers());
  const content = await getSiteContent();
  const url = (path: string) => new URL(path, origin).toString();
  const fixed = ["/", "/about", "/products", "/brands", "/catalogues", "/wholesale", "/contact"];
  return [
    ...fixed.map((path) => ({ url: url(path), lastModified: new Date(), changeFrequency: "monthly" as const, priority: path === "/" ? 1 : 0.7 })),
    ...content.categories.filter((item) => item.published).map((item) => ({ url: url(`/products/${item.slug}`), lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 })),
    ...content.products.filter((item) => item.published).map((item) => ({ url: url(`/products/${item.slug}`), lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.7 })),
    ...content.brands.filter((item) => item.published).map((item) => ({ url: url(`/brands/${item.slug}`), lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}
