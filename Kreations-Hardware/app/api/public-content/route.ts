import { NextResponse } from "next/server";
import { masterCatalogue } from "@/lib/catalogue-library";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    brands: [],
    searchAvailable: false,
    catalogues: [{
      id: masterCatalogue.id,
      title: masterCatalogue.title,
      description: masterCatalogue.description,
      fileName: masterCatalogue.fileName,
      filePath: masterCatalogue.filePath,
      pageCount: masterCatalogue.pageCount,
    }],
  }, { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } });
}
