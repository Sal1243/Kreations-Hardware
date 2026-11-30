import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "kreations-hardware-showroom",
    persistenceConfigured: Boolean(process.env.DATABASE_URL),
    adminConfigured: Boolean(process.env.ADMIN_PASSWORD && (process.env.ADMIN_SECRET || process.env.NODE_ENV !== "production")),
    ecommerce: false,
  });
}
