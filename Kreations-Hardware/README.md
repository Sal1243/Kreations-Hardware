# Kreations Hardware — Wholesale Catalogue

A Next.js 15 / React 19 / TypeScript website for the Kreations Hardware wholesale catalogue and project enquiries. The active product, brand and catalogue source is the single Markdown file supplied by the user. There are no legacy catalogue listings, PDF downloads, or per-brand catalogue pages in the active site.

## Run locally

```bash
npm ci
npm run dev
```

The development server listens on `http://localhost:3000`. Local enquiry submissions are stored in `data/enquiries.json` for development only. Production enquiry writes remain disabled unless PostgreSQL is configured.

## Active catalogue source

- Original attachment: `uploads/KH_WHOLESALE_ALL_BRANDS_catalogue.md`
- Exact static copy served for download: `public/catalogues/KH_WHOLESALE_ALL_BRANDS_catalogue.md`
- Size: 4,946,460 bytes
- SHA-256: `1ea56f5f204ca8f4f85971cbb53d9d393134547c7a1fa603263ebdda7a77add6`
- The Markdown contains four embedded full-page PNG images. Matching PNGs were extracted without editing their bytes under `public/images/kh-wholesale-catalogue-page-01.png` through `-04.png` for the on-page preview. The original Markdown download remains unchanged.

`/catalogues` shows all four original pages and a download link to the Markdown file (not a PDF). Brand marks, product information and QR codes remain in their original page artwork. QR codes were not decoded or split into standalone links. `/brands` leads to the original brand-artwork page; individual brand-slug pages return not found because no separate brand records were supplied as structured text.

`data/catalogues.json` is empty: previous catalogue, price-list and brochure records have been removed from the active site data. The legacy Google Drive download route and catalogue-card UI have also been removed. This does not delete remote Drive files; no Drive connector is available. WordPress media inspection was attempted, but the connector returned `invalid_site`, so that library remains unverified.

## Build checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Deployment status

The replacement is implemented in this local source tree and packaged at `kreations-hardware-no-admin.zip` (103 files; ZIP integrity verified), but it has not been published to GitHub or deployed to Vercel. The production alias remains on its earlier deployment until these reviewed changes are published to the linked repository and manually redeployed. The workspace has no Git metadata/remote, and no GitHub write path is available in this session. See `docs/DEPLOYMENT_GUIDE.md` and the latest section in `docs/PROGRESS.md`.

## Project constraints

- No admin dashboard or e-commerce flow.
- Do not use prior catalogues or external product/brand listings as a source.
- Do not recreate the supplied Kreations Hardware logo.
- WhatsApp remains unconfigured until an approved number is supplied; existing supplied Instagram/Facebook links are unchanged.
