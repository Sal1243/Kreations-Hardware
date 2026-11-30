import { NextRequest, NextResponse } from "next/server";
import { passwordConfigured, passwordMatches, setAdminCookie } from "@/lib/auth";
import { allowRequest } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  if (!passwordConfigured()) return NextResponse.json({ error: "Admin credentials are not configured. Set ADMIN_PASSWORD and ADMIN_SECRET." }, { status: 503 });
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!allowRequest(`admin:${ip}`, 8, 60 * 60 * 1000)) return NextResponse.json({ error: "Too many attempts. Try again later." }, { status: 429 });
  let body: { password?: string };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  if (typeof body.password !== "string" || !passwordMatches(body.password)) return NextResponse.json({ error: "The password is not correct." }, { status: 401 });
  const response = NextResponse.json({ ok: true });
  setAdminCookie(response);
  return response;
}
