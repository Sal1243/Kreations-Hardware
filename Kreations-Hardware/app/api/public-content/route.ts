import { NextResponse } from "next/server";
import { masterCatalogue } from "@/lib/catalogue-library";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    brands: [],
    catalogues: [{
      id: masterCatalogue.id,
      title: masterCatalogue.title,
      description: masterCatalogue.description,
    }],
  }, { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } });
}
