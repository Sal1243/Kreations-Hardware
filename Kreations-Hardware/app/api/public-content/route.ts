import { NextResponse } from "next/server";
import { getSiteContent } from "@/lib/repository";

export const dynamic = "force-dynamic";

export async function GET() {
  const content = await getSiteContent();
  return NextResponse.json({
    categories: content.categories.filter((item) => item.published),
    products: content.products.filter((item) => item.published),
    brands: content.brands.filter((item) => item.published),
    catalogues: content.catalogues.filter((item) => item.published),
  }, { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } });
}
