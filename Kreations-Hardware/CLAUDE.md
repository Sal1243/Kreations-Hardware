# Kreations Hardware — project context

## Active source and non-negotiable content boundary
- Use only `/home/user/uploads/KH_WHOLESALE_ALL_BRANDS_catalogue.md` as the active source for product, brand and catalogue answers. It is the user's original Markdown attachment (4,946,460 bytes; SHA-256 `1ea56f5f204ca8f4f85971cbb53d9d393134547c7a1fa603263ebdda7a77add6`).
- The exact static download copy is `public/catalogues/KH_WHOLESALE_ALL_BRANDS_catalogue.md`. Its four full-page PNGs remain embedded in the Markdown. Byte-identical PNG extractions for on-page display are `public/images/kh-wholesale-catalogue-page-01.png` through `-04.png`.
- Do not merge, retain or cite the older Drive-based catalogue records/PDFs. `data/catalogues.json` is intentionally empty; the legacy Drive download route and old PDF-card/browser components have been removed.
- Do not OCR/transcribe image-only details, decode QR codes or turn QR codes into separate links. Keep all original logos, product information and QR codes inside the supplied page artwork. Never recreate or replace the user's Kreations Hardware logo.
- Do not invent product names, brand lists, catalogue titles, prices, specifications, availability or QR destinations. The page imagery is the reference; the site search matches only the static catalogue title/summary, not image contents.
- Previous Drive-hosted files have been removed from the site's active references but were not deleted remotely because no Google Drive connector is available. WordPress list/search calls returned `invalid_site`; its media library and any separate knowledge base could not be inspected or changed. Do not claim either remote store was cleared.

## Business and feature constraints
- No e-commerce: do not add cart, checkout, payment, retail accounts/orders or transaction data.
- No admin: the user chose to remove the dashboard entirely. Do not restore admin pages, content-management endpoints, credentials or an enquiry inbox.
- Preserve current Instagram/Facebook links. WhatsApp remains unconfigured until the user supplies an approved number.
- Make only changes necessary to the catalogue replacement; leave unrelated site configuration and features alone.

## Technology and architecture
- Next.js App Router 15, React 19, TypeScript; CSS in `app/globals.css`.
- `/catalogues` displays the four original page images and links to the exact `.md` source; it is not a PDF catalogue.
- `/brands` redirects to the original brand-artwork page. Individual `/brands/[slug]` pages return not found; no brand names were transcribed into separate records.
- `/api/public-content` returns only the single catalogue's search metadata and an empty structured brand list. There is no `/api/catalogues/[id]/download` PDF proxy.
- PostgreSQL code remains for enquiries/settings, but current production health reports `persistenceConfigured:false`. Do not change database/environment configuration for the catalogue task.
- Use same-origin relative URLs from browser code. Bind local servers to `0.0.0.0` for Arena previews.

## Design / identity
- Use the user's supplied logo at `public/images/kreations-hardware-logo.png` through `components/BrandMark.tsx`. Do not redraw it.
- Generated architectural/material imagery is illustrative, not evidence of an actual product or specification.
- Preserve reduced-motion, keyboard and responsive behavior.

## Commands
- `npm ci`
- `npm run dev`
- `npm run typecheck`
- `npm run lint`
- `npm run build`

## Deployment status
The reviewed replacement is local only. Production is `https://kreations-hardware.vercel.app/`, still on deployment `dpl_Be6ydzgyZCR9zyRxH6pubr2iqP6s` from GitHub `main` commit `ca50bc86750f2d9f83837b89012d7a613a17b798`. This source workspace has no Git metadata/remote; GitHub write access is unavailable here, and Git-triggered Vercel deployments are disabled. Publish the tested source to the linked repo and manually deploy before claiming the replacement is live. Do not redeploy the old source as if it contained this change.

## Workflow
1. Keep product/brand/catalogue answers scoped to the supplied Markdown and its original page images only.
2. Verify the original attachment/copy hash and embedded image bytes if changing assets.
3. Run typecheck, lint and production build after code edits.
4. Smoke-test `/`, `/catalogues`, `/brands`, `/api/public-content`, the static Markdown file and all four page images.
5. Report the WordPress/Drive limitations and do not claim remote deletion or production deployment unless verified.
