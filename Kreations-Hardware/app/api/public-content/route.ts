import { NextResponse } from "next/server";
import { getSiteContent } from "@/lib/repository";
import { catalogueLibrary, mergeCatalogueBrands } from "@/lib/catalogue-library";

export const dynamic = "force-dynamic";

export async function GET() {
  const content = await getSiteContent();
  const brands = mergeCatalogueBrands(content.brands);
  const catalogues = catalogueLibrary.map((item) => ({
    id: item.id,
    title: item.title,
    description: `${item.brandName} · ${item.edition} · ${item.type}${item.linkStatus === "pending" ? " · link pending" : ""}`,
  }));
  return NextResponse.json({ brands, catalogues }, { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } });
}
