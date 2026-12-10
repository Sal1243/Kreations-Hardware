# Deployment guide

## Current source and production status
- Vercel project: `kreations-hardware` (`prj_MOBgO5I6WZEShYDvgxDfZTwS3rYs`), linked to `Sal1243/Kreations-Hardware` on `main`; automatic Git deployments are disabled.
- Production alias: `https://kreations-hardware.vercel.app/`.
- Current production deployment remains `dpl_Be6ydzgyZCR9zyRxH6pubr2iqP6s`, `READY` / `PROMOTED`, from commit `ca50bc86750f2d9f83837b89012d7a613a17b798`. It predates the Markdown-only replacement and must not be described as containing it.
- The workspace has no `.git` metadata/remote and this session has no GitHub write path. No new production deployment has been created. The replacement must first be published to the linked repository through an approved GitHub-capable workflow, then deployed manually.
- No Vercel project/environment settings have been changed for this catalogue task.

## Active catalogue source
- Sole source: `/home/user/uploads/KH_WHOLESALE_ALL_BRANDS_catalogue.md` (4,946,460 bytes; SHA-256 `1ea56f5f204ca8f4f85971cbb53d9d393134547c7a1fa603263ebdda7a77add6`). This Markdown file supersedes the earlier PDF expectation.
- Exact byte-for-byte copy: `public/catalogues/KH_WHOLESALE_ALL_BRANDS_catalogue.md`.
- The four embedded page images are displayed from byte-identical extractions in `public/images/kh-wholesale-catalogue-page-01.png` through `-04.png`. The uploaded Markdown itself remains unmodified and is the download target (.md, not PDF).
- `data/catalogues.json` is an empty array. Previous Drive catalogue records, old PDF browser/card components and `/api/catalogues/[id]/download` have been removed from the active source.
- `/brands` redirects to the original brand-artwork page; no structured per-brand records are exposed. Global search returns only the current Markdown catalogue title/summary and does not OCR pages or decode QR codes.
- Do not merge, reference or re-add any prior catalogue/price-list/brochure entries. Do not decode QR codes or create separate QR links.

## External storage limitations
- Earlier individual PDFs were hosted on Google Drive. No Drive connector is available, so the external originals were not deleted. The app no longer actively references or proxies them.
- WordPress media list/search calls returned `invalid_site`; the WordPress library and any separate knowledge base were not inspected or modified.
- Production health previously reported `persistenceConfigured:false`; no catalogue database was connected or cleared.
- Therefore confirm only the local active source cleanup; do not claim Drive, WordPress or DB deletion.

## Local checks
1. Use Node 20+; install with `npm ci`.
2. Run `npm run typecheck`, `npm run lint`, and `npm run build`.
3. Start the built app and verify `/`, `/catalogues`, `/brands`, `/api/public-content`, `/sitemap.xml`, and `/robots.txt`.
4. Confirm `/brands` redirects to `/catalogues#brand-logos`; any old `/brands/[slug]` and `/api/catalogues/[id]/download` paths return 404.
5. Download `/catalogues/KH_WHOLESALE_ALL_BRANDS_catalogue.md` and compare SHA-256 with the source. Confirm all four page images load and the extracted bytes match the original embedded PNG data.
6. Confirm `/api/public-content` contains an empty `brands` array and only one catalogue summary. Confirm there are no old Drive IDs/URLs in active app data or routes.
7. Check the home page and image layout on desktop/mobile, keyboard navigation, reduced motion, footer/social links and the supplied logo. Do not change WhatsApp without the user's number.

## Publish the reviewed source
1. Publish the complete reviewed local source under the linked repository's Vercel root directory `Kreations-Hardware/` using an approved GitHub-capable workflow. No GitHub credentials should be pasted into chat.
2. Run `npm ci && npm run typecheck && npm run lint && npm run build` in the repository.
3. Inspect the diff: only the source/data/docs changes needed for the catalogue replacement should be included; preserve unrelated configuration and the logo/social links.
4. After publishing, manually create a Vercel production deployment for the linked project; Git-triggered deployments are disabled.
5. Wait for `READY` / `PROMOTED`, verify the production alias and run the route/hash/image checks above. Do not claim success until the deployed output is checked.

## Production data and lead handling
- Production enquiry submissions require a persistent PostgreSQL `DATABASE_URL`; current health reports `persistenceConfigured:false` and submissions fail closed.
- With no admin inbox, configure a verified Resend sender/recipient or approved database access path before accepting production enquiries.
- Set `NEXT_PUBLIC_SITE_URL=https://kreations-hardware.vercel.app` only if needed for canonical metadata; do not change environment/project configuration as part of the catalogue-only patch.
- Optional WhatsApp requires a user-approved international number. Keep existing Instagram/Facebook links unchanged.
- Privacy notice, retention policy and business contact details still need owner approval before production lead collection.
