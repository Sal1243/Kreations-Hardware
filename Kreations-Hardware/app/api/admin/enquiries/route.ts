import { NextRequest, NextResponse } from "next/server";
import { requestIsAdmin } from "@/lib/auth";
import { listEnquiries, updateEnquiryStatus } from "@/lib/repository";
import { enquiryStatusSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  if (!requestIsAdmin(request)) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  try { return NextResponse.json({ enquiries: await listEnquiries() }, { headers: { "Cache-Control": "no-store" } }); }
  catch { return NextResponse.json({ error: "Enquiry storage is not configured." }, { status: 503 }); }
}

export async function PATCH(request: NextRequest) {
  if (!requestIsAdmin(request)) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  const parsed = enquiryStatusSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid enquiry status." }, { status: 400 });
  try {
    const updated = await updateEnquiryStatus(parsed.data.id, parsed.data.status);
    return updated ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
  } catch { return NextResponse.json({ error: "Enquiry storage is not configured." }, { status: 503 }); }
}
