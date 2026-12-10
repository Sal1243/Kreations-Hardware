# Project overview

## Purpose
A premium B2B website for Kreations Hardware, with one source-grounded all-brand wholesale catalogue, project enquiries and company contact information. Product, brand and catalogue content must be sourced only from the uploaded Markdown catalogue and its embedded page images.

## Active catalogue
- Original: `uploads/KH_WHOLESALE_ALL_BRANDS_catalogue.md` (4,946,460 bytes; SHA-256 `1ea56f5f204ca8f4f85971cbb53d9d393134547c7a1fa603263ebdda7a77add6`).
- Public copy: `public/catalogues/KH_WHOLESALE_ALL_BRANDS_catalogue.md`, byte-identical to the original.
- The source contains four embedded full-page PNG images. Byte-identical extractions under `public/images/kh-wholesale-catalogue-page-01.png` through `-04.png` are used only to display the original pages in the site.
- The user provided Markdown, not a PDF. The website downloads the exact `.md` file and displays all four full-page images. QR codes remain intact; do not decode, OCR, transcribe image-only details, merge previous documents, or turn QRs into separate links.
- `data/catalogues.json` is `[]`. Prior PDF cards, brand catalogue listings, Drive URL generation and the same-origin PDF download route have been removed from the active app.

## Public experience
- `/`: company introduction, original-source catalogue links and B2B enquiry entry.
- `/catalogues`: one current catalogue, all four original pages, one exact Markdown download.
- `/brands`: redirects to page 4's original brand artwork. Individual brand-slug paths return 404; no structured manufacturer-name list is maintained.
- `/about`, `/wholesale`, `/contact`: company context, enquiry forms and contact placeholders.
- No product browsing routes, e-commerce, admin dashboard or enquiry inbox.

## Implementation
Next.js 15 App Router, React 19, TypeScript, custom CSS, Postgres-ready enquiry persistence (not configured in production), optional Resend notification and no admin UI. Current production health reports `persistenceConfigured:false`; lead submissions fail closed without a database.

## External-system status and limits
- WordPress list/search calls returned `invalid_site`; media and any separate knowledge base could not be inspected or edited.
- Older Drive-hosted PDF files are not referenced by the active app, but they were not deleted remotely because no Drive connector is available.
- The production alias still points to the earlier deployment until this source is published through an approved GitHub workflow and manually deployed to Vercel. See `docs/DEPLOYMENT_GUIDE.md`.
