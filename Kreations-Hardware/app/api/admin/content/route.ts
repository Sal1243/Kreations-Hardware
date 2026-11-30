import { NextRequest, NextResponse } from "next/server";
import { requestIsAdmin } from "@/lib/auth";
import { deleteCatalogEntity, getSiteContent, saveBusinessSettings, upsertCatalogEntity, type CatalogEntity } from "@/lib/repository";
import { safeExternalUrl } from "@/lib/utils";
import type { BusinessSettings } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const entities = new Set<CatalogEntity>(["category", "brand", "product", "catalogue"]);
const text = (value: unknown, max: number) => typeof value === "string" ? value.trim().slice(0, max) : "";
const safeAsset = (value: string) => value.startsWith("/") && !value.startsWith("//") ? value : (safeExternalUrl(value) ?? "");

export async function GET(request: NextRequest) {
  if (!requestIsAdmin(request)) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const content = await getSiteContent();
  return NextResponse.json(content, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: NextRequest) {
  if (!requestIsAdmin(request)) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }
  try {
    if (body.action === "settings") {
      const source = (body.settings ?? {}) as Record<string, unknown>;
      const email = text(source.email, 254);
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "Enter a valid business email address." }, { status: 400 });
      const socialLinks = Array.isArray(source.socialLinks) ? source.socialLinks.slice(0, 8).map((item) => {
        const link = item as Record<string, unknown>;
        return { label: text(link.label, 40), url: safeExternalUrl(text(link.url, 500)) ?? "" };
      }).filter((item) => item.label && item.url) : [];
      const settings: BusinessSettings = {
        legalName: text(source.legalName, 180),
        tagline: text(source.tagline, 200),
        homepageIntroduction: text(source.homepageIntroduction, 600),
        aboutIntroduction: text(source.aboutIntroduction, 1200),
        email,
        phone: text(source.phone, 50),
        whatsappNumber: text(source.whatsappNumber, 30).replace(/\D/g, ""),
        address: text(source.address, 500),
        socialLinks,
      };
      await saveBusinessSettings(settings);
      return NextResponse.json({ ok: true, settings });
    }
    const entity = body.entity as CatalogEntity;
    if (!entities.has(entity)) return NextResponse.json({ error: "Unknown content type." }, { status: 400 });
    if (body.action === "delete") {
      const id = text(body.id, 100);
      if (!id) return NextResponse.json({ error: "Missing item id." }, { status: 400 });
      const deleted = await deleteCatalogEntity(entity, id);
      return NextResponse.json({ ok: true, deleted });
    }
    if (body.action !== "upsert" || !body.record || typeof body.record !== "object") return NextResponse.json({ error: "Invalid content action." }, { status: 400 });
    const record = body.record as Record<string, unknown>;
    const approvedRecord: Record<string, unknown> = {
      ...record,
      name: text(record.name ?? record.title, 180),
      title: text(record.title ?? record.name, 180),
      description: text(record.description, 6000),
      summary: text(record.summary, 500),
      productInterest: text(record.productInterest, 320),
      slug: text(record.slug, 100),
      image: safeAsset(text(record.image, 800)),
      logoUrl: safeAsset(text(record.logoUrl, 800)),
      websiteUrl: safeExternalUrl(text(record.websiteUrl, 800)) ?? "",
      pdfUrl: text(record.pdfUrl, 1200),
      coverUrl: safeAsset(text(record.coverUrl, 800)),
      qrDestinationUrl: safeExternalUrl(text(record.qrDestinationUrl, 1200)) ?? "",
      revision: text(record.revision, 120),
      images: Array.isArray(record.images) ? record.images.slice(0, 12).map((value) => safeAsset(text(value, 800))).filter(Boolean) : [],
      specifications: Array.isArray(record.specifications) ? record.specifications.slice(0, 30).map((value) => {
        const spec = value as Record<string, unknown>;
        return { label: text(spec.label, 80), value: text(spec.value, 240) };
      }).filter((spec) => spec.label && spec.value) : [],
    };
    if (!approvedRecord.name) return NextResponse.json({ error: "A name is required." }, { status: 400 });
    if (entity === "product") {
      const content = await getSiteContent();
      if (!content.categories.some((item) => item.id === text(record.categoryId, 100))) return NextResponse.json({ error: "Select an existing product category." }, { status: 400 });
      if (record.brandId && !content.brands.some((item) => item.id === text(record.brandId, 100))) return NextResponse.json({ error: "Select an existing manufacturer or leave it blank." }, { status: 400 });
    }
    if (entity === "catalogue") {
      const pdfUrl = approvedRecord.pdfUrl as string;
      const allowed = pdfUrl.startsWith("/") && !pdfUrl.startsWith("//") || Boolean(safeExternalUrl(pdfUrl));
      if (!allowed) return NextResponse.json({ error: "Use a secure HTTPS PDF URL or a site-relative path." }, { status: 400 });
      const content = await getSiteContent();
      if (record.brandId && !content.brands.some((item) => item.id === text(record.brandId, 100))) return NextResponse.json({ error: "Select an existing manufacturer or leave it blank." }, { status: 400 });
      if (record.categoryId && !content.categories.some((item) => item.id === text(record.categoryId, 100))) return NextResponse.json({ error: "Select an existing category or leave it blank." }, { status: 400 });
    }
    const saved = await upsertCatalogEntity(entity, approvedRecord);
    return NextResponse.json({ ok: true, record: saved }, { status: 201 });
  } catch (error) {
    console.error("Admin content operation failed:", error);
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to save content." }, { status: 400 });
  }
}
