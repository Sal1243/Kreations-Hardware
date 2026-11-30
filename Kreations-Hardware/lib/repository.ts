import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { Pool } from "pg";
import { seedContent } from "@/lib/seed";
import type { BusinessSettings, Catalogue, Category, Enquiry, EnquiryStatus, SiteContent } from "@/lib/types";

const dataDir = path.join(process.cwd(), "data");
const catalogPath = path.join(dataDir, "catalog.json");
const enquiriesPath = path.join(dataDir, "enquiries.json");
let pool: Pool | null = null;

function dbPool() {
  if (!process.env.DATABASE_URL) return null;
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.DATABASE_SSL === "false" ? false : { rejectUnauthorized: process.env.DATABASE_SSL_VERIFY !== "false" },
      max: 4,
      idleTimeoutMillis: 20_000,
      connectionTimeoutMillis: 8_000,
    });
  }
  return pool;
}

function localWritable() {
  return process.env.NODE_ENV !== "production" && !process.env.VERCEL;
}

async function readJson<T>(file: string, fallback: T): Promise<T> {
  try {
    const raw = await readFile(file, "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeJson<T>(file: string, value: T) {
  if (!localWritable()) throw new Error("Persistent storage is not configured. Set DATABASE_URL before enabling production writes.");
  await mkdir(dataDir, { recursive: true });
  await writeFile(file, `${JSON.stringify(value, null, 2)}\n`, "utf8");
}

function normalizeContent(value: Partial<SiteContent> | null | undefined): SiteContent {
  return {
    categories: Array.isArray(value?.categories) && value.categories.length ? value.categories : seedContent.categories,
    brands: Array.isArray(value?.brands) ? value.brands : [],
    products: Array.isArray(value?.products) ? value.products : [],
    catalogues: Array.isArray(value?.catalogues) ? value.catalogues : [],
    settings: { ...seedContent.settings, ...(value?.settings ?? {}), whatsappNumber: value?.settings?.whatsappNumber || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "" },
  };
}

export async function getSiteContent(): Promise<SiteContent> {
  const db = dbPool();
  if (!db) {
    if (localWritable()) return normalizeContent(await readJson<Partial<SiteContent>>(catalogPath, seedContent));
    return normalizeContent(seedContent);
  }
  try {
    const [categories, brands, products, catalogues, settings] = await Promise.all([
      db.query("SELECT id, name, slug, description, image_url, sort_order, published FROM categories ORDER BY sort_order, name"),
      db.query("SELECT id, name, slug, description, logo_url, website_url, published FROM brands ORDER BY name"),
      db.query("SELECT id, name, slug, category_id, brand_id, summary, description, image_url, images, specifications, published FROM products ORDER BY name"),
      db.query("SELECT id, title, brand_id, description, revision, pdf_url, cover_url, qr_destination_url, category_id, published FROM catalogues ORDER BY title"),
      db.query("SELECT value FROM site_settings WHERE key = 'business' LIMIT 1"),
    ]);
    return {
      categories: categories.rows.map((r) => ({ id: r.id, name: r.name, slug: r.slug, description: r.description ?? "", image: r.image_url ?? "", sortOrder: r.sort_order ?? 0, published: r.published })),
      brands: brands.rows.map((r) => ({ id: r.id, name: r.name, slug: r.slug, description: r.description ?? "", logoUrl: r.logo_url ?? "", websiteUrl: r.website_url ?? "", published: r.published })),
      products: products.rows.map((r) => ({ id: r.id, name: r.name, slug: r.slug, categoryId: r.category_id, brandId: r.brand_id ?? "", summary: r.summary ?? "", description: r.description ?? "", image: r.image_url ?? "", images: r.images ?? [], specifications: r.specifications ?? [], published: r.published })),
      catalogues: catalogues.rows.map((r) => ({ id: r.id, title: r.title, brandId: r.brand_id ?? "", description: r.description ?? "", revision: r.revision ?? "", pdfUrl: r.pdf_url, coverUrl: r.cover_url ?? "", qrDestinationUrl: r.qr_destination_url ?? "", categoryId: r.category_id ?? "", published: r.published })),
      settings: { ...seedContent.settings, ...(settings.rows[0]?.value ?? {}), whatsappNumber: settings.rows[0]?.value?.whatsappNumber || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "" },
    };
  } catch (error) {
    console.error("Could not read published content from PostgreSQL:", error);
    if (localWritable()) return normalizeContent(await readJson<Partial<SiteContent>>(catalogPath, seedContent));
    return seedContent;
  }
}

export async function saveEnquiry(enquiry: Omit<Enquiry, "id" | "createdAt" | "status">) {
  const record: Enquiry = { ...enquiry, id: randomUUID(), createdAt: new Date().toISOString(), status: "new" };
  const db = dbPool();
  if (db) {
    await db.query(
      `INSERT INTO enquiries (id, type, customer_name, company_name, email, phone, product_interest, quantity, message, status, source)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,'new',$10)`,
      [record.id, record.type, record.name, record.company ?? null, record.email, record.phone, record.product ?? null, record.quantity ?? null, record.message, record.source ?? null],
    );
    return record;
  }
  if (!localWritable()) throw new Error("Enquiry storage is not configured. Set DATABASE_URL before enabling production submissions.");
  const existing = await readJson<Enquiry[]>(enquiriesPath, []);
  existing.unshift(record);
  await writeJson(enquiriesPath, existing);
  return record;
}

export async function listEnquiries(): Promise<Enquiry[]> {
  const db = dbPool();
  if (db) {
    const result = await db.query("SELECT id, type, customer_name, company_name, email, phone, product_interest, quantity, message, status, created_at, source FROM enquiries ORDER BY created_at DESC LIMIT 500");
    return result.rows.map((r) => ({ id: r.id, type: r.type, name: r.customer_name, company: r.company_name ?? "", email: r.email, phone: r.phone, product: r.product_interest ?? "", quantity: r.quantity ?? "", message: r.message, status: r.status, createdAt: new Date(r.created_at).toISOString(), source: r.source ?? "" }));
  }
  if (!localWritable()) throw new Error("Enquiry storage is not configured.");
  return readJson<Enquiry[]>(enquiriesPath, []);
}

export async function updateEnquiryStatus(id: string, status: EnquiryStatus) {
  const db = dbPool();
  if (db) {
    const result = await db.query("UPDATE enquiries SET status = $2, updated_at = NOW() WHERE id = $1 RETURNING id", [id, status]);
    return result.rowCount === 1;
  }
  if (!localWritable()) throw new Error("Enquiry storage is not configured.");
  const records = await readJson<Enquiry[]>(enquiriesPath, []);
  const index = records.findIndex((item) => item.id === id);
  if (index < 0) return false;
  records[index].status = status;
  await writeJson(enquiriesPath, records);
  return true;
}

export type CatalogEntity = "category" | "brand" | "product" | "catalogue";

function slugify(input: string) {
  return input.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 90);
}

export async function upsertCatalogEntity(entity: CatalogEntity, raw: Record<string, unknown>) {
  const content = await getSiteContent();
  const name = String(raw.name ?? raw.title ?? "").trim();
  const id = String(raw.id ?? randomUUID());
  const submittedSlug = String(raw.slug ?? "").trim();
  const slug = slugify(submittedSlug || name);
  if (!name || !slug) throw new Error("A name and a valid slug are required.");
  const published = raw.published !== false;
  const db = dbPool();

  if (entity === "category") {
    const record: Category = { id, name, slug, description: String(raw.description ?? "").trim(), image: String(raw.image ?? "").trim(), sortOrder: Number.isFinite(Number(raw.sortOrder)) ? Number(raw.sortOrder) : 99, published };
    if (db) await db.query(`INSERT INTO categories (id,name,slug,description,image_url,sort_order,published) VALUES ($1,$2,$3,$4,$5,$6,$7) ON CONFLICT(id) DO UPDATE SET name=EXCLUDED.name,slug=EXCLUDED.slug,description=EXCLUDED.description,image_url=EXCLUDED.image_url,sort_order=EXCLUDED.sort_order,published=EXCLUDED.published,updated_at=NOW()`, [id,name,slug,record.description,record.image ?? "",record.sortOrder,published]);
    else { if (content.categories.some((item) => item.slug === slug && item.id !== id)) throw new Error("A category with this URL slug already exists."); content.categories = content.categories.filter((item) => item.id !== id).concat(record); await writeJson(catalogPath, content); }
    return record;
  }
  if (entity === "brand") {
    const record = { id, name, slug, description: String(raw.description ?? "").trim(), logoUrl: String(raw.logoUrl ?? "").trim(), websiteUrl: String(raw.websiteUrl ?? "").trim(), published };
    if (db) await db.query(`INSERT INTO brands (id,name,slug,description,logo_url,website_url,published) VALUES ($1,$2,$3,$4,$5,$6,$7) ON CONFLICT(id) DO UPDATE SET name=EXCLUDED.name,slug=EXCLUDED.slug,description=EXCLUDED.description,logo_url=EXCLUDED.logo_url,website_url=EXCLUDED.website_url,published=EXCLUDED.published,updated_at=NOW()`, [id,name,slug,record.description,record.logoUrl,record.websiteUrl,published]);
    else { if (content.brands.some((item) => item.slug === slug && item.id !== id)) throw new Error("A manufacturer with this URL slug already exists."); content.brands = content.brands.filter((item) => item.id !== id).concat(record); await writeJson(catalogPath, content); }
    return record;
  }
  if (entity === "product") {
    const record = { id, name, slug, categoryId: String(raw.categoryId ?? ""), brandId: String(raw.brandId ?? "") || undefined, summary: String(raw.summary ?? "").trim(), description: String(raw.description ?? "").trim(), image: String(raw.image ?? "").trim(), images: Array.isArray(raw.images) ? raw.images.map(String).slice(0, 12) : [], specifications: Array.isArray(raw.specifications) ? raw.specifications.slice(0, 30).map((item) => ({ label: String((item as {label?:unknown}).label ?? ""), value: String((item as {value?:unknown}).value ?? "") })) : [], published };
    if (db) await db.query(`INSERT INTO products (id,name,slug,category_id,brand_id,summary,description,image_url,images,specifications,published) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9::jsonb,$10::jsonb,$11) ON CONFLICT(id) DO UPDATE SET name=EXCLUDED.name,slug=EXCLUDED.slug,category_id=EXCLUDED.category_id,brand_id=EXCLUDED.brand_id,summary=EXCLUDED.summary,description=EXCLUDED.description,image_url=EXCLUDED.image_url,images=EXCLUDED.images,specifications=EXCLUDED.specifications,published=EXCLUDED.published,updated_at=NOW()`, [id,name,slug,record.categoryId,record.brandId ?? null,record.summary,record.description,record.image ?? "",JSON.stringify(record.images),JSON.stringify(record.specifications),published]);
    else { if (content.products.some((item) => item.slug === slug && item.id !== id)) throw new Error("A product with this URL slug already exists."); content.products = content.products.filter((item) => item.id !== id).concat(record); await writeJson(catalogPath, content); }
    return record;
  }
  const record: Catalogue = { id, title: name, brandId: String(raw.brandId ?? "") || undefined, description: String(raw.description ?? "").trim(), revision: String(raw.revision ?? "").trim(), pdfUrl: String(raw.pdfUrl ?? "").trim(), coverUrl: String(raw.coverUrl ?? "").trim(), qrDestinationUrl: String(raw.qrDestinationUrl ?? "").trim(), categoryId: String(raw.categoryId ?? "") || undefined, published };
  if (!record.pdfUrl) throw new Error("A catalogue PDF URL is required.");
  if (db) await db.query(`INSERT INTO catalogues (id,title,brand_id,description,revision,pdf_url,cover_url,qr_destination_url,category_id,published) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) ON CONFLICT(id) DO UPDATE SET title=EXCLUDED.title,brand_id=EXCLUDED.brand_id,description=EXCLUDED.description,revision=EXCLUDED.revision,pdf_url=EXCLUDED.pdf_url,cover_url=EXCLUDED.cover_url,qr_destination_url=EXCLUDED.qr_destination_url,category_id=EXCLUDED.category_id,published=EXCLUDED.published,updated_at=NOW()`, [id,record.title,record.brandId ?? null,record.description ?? "",record.revision ?? "",record.pdfUrl,record.coverUrl ?? "",record.qrDestinationUrl ?? "",record.categoryId ?? null,published]);
  else { content.catalogues = content.catalogues.filter((item) => item.id !== id).concat(record); await writeJson(catalogPath, content); }
  return record;
}

export async function deleteCatalogEntity(entity: CatalogEntity, id: string) {
  const content = await getSiteContent();
  const db = dbPool();
  const table = entity === "category" ? "categories" : entity === "brand" ? "brands" : entity === "product" ? "products" : "catalogues";
  if (db) {
    const result = await db.query(`DELETE FROM ${table} WHERE id = $1`, [id]);
    return result.rowCount === 1;
  }
  if (!localWritable()) throw new Error("Content storage is not configured.");
  const collection = entity === "category" ? "categories" : entity === "brand" ? "brands" : entity === "product" ? "products" : "catalogues";
  const before = content[collection].length;
  if (collection === "categories") {
    if (content.products.some((item) => item.categoryId === id)) throw new Error("This category is assigned to a product. Reassign those products before deleting it.");
    content.categories = content.categories.filter((item) => item.id !== id);
    content.catalogues = content.catalogues.map((item) => item.categoryId === id ? { ...item, categoryId: undefined } : item);
  }
  else if (collection === "brands") {
    content.products = content.products.map((item) => item.brandId === id ? { ...item, brandId: undefined } : item);
    content.catalogues = content.catalogues.map((item) => item.brandId === id ? { ...item, brandId: undefined } : item);
    content.brands = content.brands.filter((item) => item.id !== id);
  }
  else if (collection === "products") content.products = content.products.filter((item) => item.id !== id);
  else content.catalogues = content.catalogues.filter((item) => item.id !== id);
  await writeJson(catalogPath, content);
  return content[collection].length !== before;
}

export async function saveBusinessSettings(settings: BusinessSettings) {
  const db = dbPool();
  if (db) {
    await db.query("INSERT INTO site_settings (key,value) VALUES ('business',$1::jsonb) ON CONFLICT(key) DO UPDATE SET value=EXCLUDED.value,updated_at=NOW()", [JSON.stringify(settings)]);
    return settings;
  }
  if (!localWritable()) throw new Error("Content storage is not configured.");
  const content = await getSiteContent();
  content.settings = settings;
  await writeJson(catalogPath, content);
  return settings;
}
