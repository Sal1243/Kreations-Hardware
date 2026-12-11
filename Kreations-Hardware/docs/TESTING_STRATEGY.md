# Testing strategy

## Catalogue-source integrity
- Confirm `uploads/KH_WHOLESALE_ALL_BRANDS_catalogue.md` and `public/catalogues/KH_WHOLESALE_ALL_BRANDS_catalogue.md` are byte-identical (expected SHA-256 `1ea56f5f204ca8f4f85971cbb53d9d393134547c7a1fa603263ebdda7a77add6`).
- Confirm the four static page PNGs are byte-identical to the embedded PNG payloads and load as `image/png` from `/images/kh-wholesale-catalogue-page-01.png` through `-04.png`.
- Do not OCR or decode QR codes. Do not merge or reference older catalogue files.
- Confirm `/catalogues` shows four complete page images and links to the original `.md` file, not a PDF.

## Catalogue routes / API
- `GET /catalogues`: HTTP 200; original page 1 and page 4 are present in rendered markup; no Google Drive URLs or old PDF records.
- `GET /catalogues/KH_WHOLESALE_ALL_BRANDS_catalogue.md`: HTTP 200 and body hash matches the original.
- `GET /brands`: redirects to `/catalogues#brand-logos`.
- `GET /brands/{legacy-slug}`: HTTP 404; no per-brand records remain active.
- `GET /api/public-content`: HTTP 200; `brands` is empty and there is exactly one current catalogue metadata record.
- `GET /api/catalogues/{id}/download`: HTTP 404; legacy PDF download proxy is removed.
- Confirm `data/catalogues.json` parses as an empty array and no legacy catalogue file IDs/Drive URLs remain in active app source/data.

## Build and general site
- Run `npm run typecheck`, `npm run lint`, and `npm run build`.
- Smoke `/`, `/catalogues`, `/about`, `/brands`, `/wholesale`, `/contact`, `/api/health`, `/api/public-content`, `/sitemap.xml` and `/robots.txt`.
- Re-check supplied company logo and social links, responsive layout, keyboard accessibility and reduced-motion behavior. Do not configure WhatsApp without a user-provided approved number.
- Confirm no `/products`, `/admin`, e-commerce or content-management routes.

## External-system checks
- WordPress currently returns `invalid_site`; do not report WordPress media deletion as tested.
- Google Drive is not connected. Old remote PDFs were not deleted; do not perform link checks or claim remote deletion without authorized access.
- Production persistence currently reports `false`; do not claim a database catalogue store was cleared.
- Repeat the smoke/hash checks against the production alias only after the replacement source is published and a new Vercel deployment is verified `READY` / `PROMOTED`.
