import { NextRequest, NextResponse } from "next/server";
import { saveEnquiry } from "@/lib/repository";
import type { Enquiry } from "@/lib/types";
import { allowRequest } from "@/lib/rate-limit";
import { enquirySchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!allowRequest(ip)) return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request body." }, { status: 400 }); }
  if (body && typeof body === "object" && !Array.isArray(body)) {
    const honeypot = (body as Record<string, unknown>).website;
    if (typeof honeypot === "string" && honeypot.trim()) return NextResponse.json({ ok: true, message: "Thank you. Your enquiry has been received." });
  }
  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Please review the form." }, { status: 400 });
  const values: Omit<Enquiry, "id" | "createdAt" | "status"> = {
    type: parsed.data.type, name: parsed.data.name, company: parsed.data.company, email: parsed.data.email,
    phone: parsed.data.phone, product: parsed.data.product, quantity: parsed.data.quantity, message: parsed.data.message, source: parsed.data.source,
  };
  try {
    const record = await saveEnquiry(values);
    const apiKey = process.env.RESEND_API_KEY;
    const recipient = process.env.ENQUIRY_NOTIFICATION_EMAIL;
    const from = process.env.ENQUIRY_FROM_EMAIL;
    if (apiKey && recipient && from) {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from,
          to: [recipient],
          subject: `New ${record.type} enquiry · ${record.name}`,
          text: [`Name: ${record.name}`, `Company: ${record.company || "Not supplied"}`, `Email: ${record.email}`, `Phone: ${record.phone}`, `Interest: ${record.product || "Not specified"}`, `Quantity: ${record.quantity || "Not specified"}`, "", record.message].join("\n"),
        }),
      });
      if (!response.ok) console.error("Enquiry saved, but Resend notification failed:", await response.text());
    }
    return NextResponse.json({ ok: true, id: record.id, message: "Thank you. Your enquiry has been received." }, { status: 201 });
  } catch (error) {
    console.error("Enquiry submission failed:", error);
    return NextResponse.json({ error: "Enquiries are temporarily unavailable. Please try again shortly." }, { status: 503 });
  }
}
