# Kreations Hardware — B2B Catalogue Library

A Next.js 15 / React 19 / TypeScript corporate website for a premium wholesale hardware catalogue library and business enquiries. Visitors browse complete brand catalogues, brochures and price lists—not individual product listings—and preview or download each whole PDF. There is intentionally no admin dashboard or e-commerce flow.

## Run locally

```bash
cp .env.example .env.local
npm install
npm run dev
```

The development server listens on `http://localhost:3000`. Local enquiry submissions are stored in `data/enquiries.json` for development only. Catalogue directory metadata lives in `data/catalogues.json`; the corresponding PDFs are hosted in Google Drive and linked by the source file IDs supplied for this project.

## Build checks

```bash
npm run typecheck
npm run lint
npm run build
npm run check:catalogue-links
```

`check:catalogue-links` verifies each available Drive preview and checks the first bytes of a ranged PDF download. It needs network access.

## Catalogue library

`/catalogues` contains the 24 supplied directory records: 23 working Drive PDF links and one Kreations Hardware Legs link awaiting QR rescan. Each full-document card includes brand, title, edition, document type, PDF badge, new-tab preview and a separately named download. Search and filters cover brand, year and document type; brand browsing is alphabetic. The download API only streams IDs present in the source JSON, sets a meaningful PDF filename, and returns a friendly unavailable page if Drive access changes. Preview links open directly in Google Drive without navigating away from the site.

The 23 supplied links were checked during integration: Drive preview pages returned HTTP 200, and ranged downloads returned HTTP 206 with `%PDF` file signatures. Drive availability is still subject to the owner's sharing settings. The official Kreations Hardware logo supplied by the user is used in the shared site header, footer and welcome intro. No manufacturer logos were supplied, so catalogue cards use text brand names rather than fabricated marks.

Two provided catalogue labels differed from the linked PDF editions: the Godrej Safes source identifies July 2026, and the Hafele PDF identifies June 2026. Their displayed titles/editions use the accessible PDF's actual edition; the originally supplied labels remain in `data/catalogues.json` for traceability. See `docs/PROGRESS.md`.

## Production notes

Production enquiry submissions require a persistent PostgreSQL `DATABASE_URL`; run `db/migrations/0001_init.sql` first. With no admin inbox, configure a verified Resend sender/recipient (`RESEND_API_KEY`, `ENQUIRY_NOTIFICATION_EMAIL`, and `ENQUIRY_FROM_EMAIL`) if staff should receive enquiry emails. Alternatively, use an approved database access process. See `docs/DEPLOYMENT_GUIDE.md`.

## Source-content boundaries

No PDF binaries were copied into the repository; the user supplied Google Drive IDs and the browser preview/download links are constructed from those IDs. Google Drive's authenticated connector is not connected in this session, but the 23 user-supplied public URLs were directly checked for accessible PDF responses. The second Kreations Hardware Legs link remains explicitly pending; no URL has been invented. Generated architectural visuals are illustrative art direction, not authentic products.
