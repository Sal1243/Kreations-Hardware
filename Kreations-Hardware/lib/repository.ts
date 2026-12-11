import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { Pool } from "pg";
import { seedContent } from "@/lib/seed";
import type { Enquiry, SiteContent } from "@/lib/types";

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
    categories: [],
    brands: [],
    products: [],
    catalogues: [],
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
    const settings = await db.query("SELECT value FROM site_settings WHERE key = 'business' LIMIT 1");
    return normalizeContent({
      settings: { ...seedContent.settings, ...(settings.rows[0]?.value ?? {}), whatsappNumber: settings.rows[0]?.value?.whatsappNumber || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "" },
    });
  } catch (error) {
    console.error("Could not read business settings from PostgreSQL:", error);
    if (localWritable()) return normalizeContent(await readJson<Partial<SiteContent>>(catalogPath, seedContent));
    return normalizeContent(seedContent);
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
