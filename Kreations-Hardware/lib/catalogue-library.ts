import rawCatalogueDirectory from "@/data/catalogues.json";
import type { Brand } from "@/lib/types";

export type CatalogueDocumentType = "Price List" | "Product Catalogue" | "Brochure" | "MRP List";

export type CatalogueDirectoryRecord = {
  id: string;
  brandName: string;
  brandSlug: string;
  title: string;
  suppliedTitle?: string;
  edition: string;
  years: number[];
  type: CatalogueDocumentType;
  fileId: string | null;
  linkStatus: "available" | "pending";
};

export type CatalogueDirectoryEntry = CatalogueDirectoryRecord & {
  previewUrl: string | null;
  downloadUrl: string | null;
  sourceUrl: string | null;
  downloadFileName: string;
};

export type CatalogueDirectoryBrand = {
  id: string;
  name: string;
  slug: string;
  catalogueCount: number;
};

const records = rawCatalogueDirectory as CatalogueDirectoryRecord[];
const slugify = (value: string) => value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const catalogueLibrary: CatalogueDirectoryEntry[] = records.map((record) => {
  const titleSlug = slugify(record.title);
  const brandSlug = slugify(record.brandName);
  const fileStem = titleSlug.includes(brandSlug) ? titleSlug : `${brandSlug}-${titleSlug}`;
  return {
    ...record,
    previewUrl: record.fileId ? `https://drive.google.com/file/d/${record.fileId}/preview` : null,
    downloadUrl: record.fileId ? `https://drive.google.com/uc?export=download&id=${record.fileId}` : null,
    sourceUrl: record.fileId ? `https://drive.google.com/file/d/${record.fileId}/view` : null,
    downloadFileName: `${fileStem || record.id}.pdf`,
  };
});

const brandIndex = new Map<string, CatalogueDirectoryBrand>();
for (const entry of catalogueLibrary) {
  const existing = brandIndex.get(entry.brandSlug);
  if (existing) existing.catalogueCount += 1;
  else brandIndex.set(entry.brandSlug, { id: entry.brandSlug, name: entry.brandName, slug: entry.brandSlug, catalogueCount: 1 });
}

export const catalogueBrands = [...brandIndex.values()].sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));

/** User-supplied catalogue brands are informational directory entries, not claims of endorsement. */
export function mergeCatalogueBrands(approvedBrands: Brand[]): Brand[] {
  const merged = new Map<string, Brand>();
  for (const brand of catalogueBrands) {
    merged.set(brand.slug, {
      id: `catalogue-brand-${brand.slug}`,
      name: brand.name,
      slug: brand.slug,
      description: `Browse the separately named catalogue PDFs listed for ${brand.name}.`,
      published: true,
    });
  }
  for (const brand of approvedBrands.filter((item) => item.published)) merged.set(brand.slug, brand);
  return [...merged.values()].sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));
}

export function getCatalogueBrand(slug: string): CatalogueDirectoryBrand | undefined {
  return catalogueBrands.find((brand) => brand.slug === slug);
}
