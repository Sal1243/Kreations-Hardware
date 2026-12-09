# Deployment guide

## Current Git/Vercel status — 2026-11-29
- User-supplied repository: `https://github.com/Sal1243/Kreations-Hardware.git`.
- Vercel project `kreations-hardware` (ID `prj_MOBgO5I6WZEShYDvgxDfZTwS3rYs`) is set to Next.js, root `Kreations-Hardware`, install `npm ci`, build `npm run build`; it remains connected to `Sal1243/Kreations-Hardware` on `main`.
- Current production deployment `dpl_EQyxcatvotvJS6wZbT4qs3v3B3z6` from GitHub `main` commit `98251504f2d4eb4cda859f9e7aa9605a12a81094` is `READY`/`PROMOTED` and owns `https://kreations-hardware.vercel.app/`.
- The official user-supplied transparent logo PNG is deployed as `public/images/kreations-hardware-logo.png` and used in the header, footer and welcome intro. The latest visual refinement in the local workspace removes the logo's separate black backing and uses a coordinated charcoal header instead, allowing the transparent artwork to blend into the header. Official Instagram/Facebook links are also in the local footer; the WhatsApp icon/link appears only when a verified number is configured. These local updates have not yet been published to GitHub `main` or production.
- The workspace adds an optional catalogue-page master-download button configured by the server-only `MASTER_CATALOGUE_URL`. The 23 currently available PDFs are merged and verified at `/home/user/kreations-hardware-master-catalogue-library.pdf` (1,955 pages, 23 bookmarks, 577.3 MiB); the separate Legs PDF remains pending and is not included. Vercel Hobby's static file upload limit is 100 MB, so host this file externally (e.g. Google Drive), then set `MASTER_CATALOGUE_URL` to its approved public direct-download URL.
- The detached workspace has no Git metadata or remote. Run checks in the workspace, then publish the reviewed source change to the linked repository and manually deploy the new `main` commit. Current `npm run typecheck`, `npm run lint`, and `npm run build` pass; the local preview runs on port 3103.
- Production smoke check: `/`, `/catalogues`, and `/brands` return 200 and reference the logo. The live logo PNG returns 200 (`image/png`) and matches the local source. Catalogue page shows 24 records, 23 linked PDFs, 1 pending link, and 18 brands. All 23 allowlisted same-origin PDF download routes returned HTTP 206 and a `%PDF-` signature with descriptive filenames. The pending Legs route and unknown document routes return 404. `/products`, `/admin`, `/products/example`, and `/api/admin/content` return 404.
- `/api/health` returns `status: ok`, `persistenceConfigured: false`, and `ecommerce: false`. No production database was configured.
- An earlier production attempt `dpl_91pHKo5LXsXWutrM63DH2ECrV97C` from commit `c5a956b34a185c099dd927b51e62c6b71cc5f884` failed because `app/api/admin/content/route.ts` imported missing `saveBusinessSettings` from `lib/repository.ts`; a later commit fixed the deployment source and is now promoted.
- Automatic Git-triggered deployment creation remains disabled; the successful deployment above was created manually from the repository source.
- `data/catalogues.json` contains 24 supplied catalogue records: 23 source Drive IDs and one link pending QR rescan. All 23 anonymous preview endpoints returned HTTP 200; ranged download links returned HTTP 206 with a `%PDF` signature. PDFs remain hosted in Drive; no document binaries were imported.
- Godrej Safes source edition was verified as July 2026 (`JULY-2026/V8`), not the user directory’s April 2025 label. Hafele PDF is June 2026/Jun-26, not the directory’s Feb 2026 label. Cards display the source edition, with original labels preserved in `suppliedTitle`. OZONE Safe & Lock PDF says MRP effective 1 Mar 2026 and is categorized as MRP List.
- Production health reports `persistenceConfigured:false`. No `DATABASE_URL` or Resend configuration is present. Production enquiry submissions fail closed. With no admin inbox, verified email notifications or approved database access are required for staff to access leads.

## Local development
1. Use Node 20+.
2. `cp .env.example .env.local`.
3. `npm install && npm run dev`.
4. Local enquiry data is written to `data/enquiries.json`; the site intentionally has no admin dashboard or content editor. Catalogue metadata is in `data/catalogues.json`; Drive PDFs remain external.

## Catalogue data and links
1. Maintain one record per complete source PDF in `data/catalogues.json`; do not add individual products.
2. For a real Drive file, set the exact `fileId`, title, brand/slug, edition, year(s), type and `linkStatus:"available"`. Preview/download URLs and the filename are derived in `lib/catalogue-library.ts`.
3. For a missing source, keep `fileId:null` and `linkStatus:"pending"`. Do not guess/resynthesize a QR URL.
4. Before publishing a changed link, check the Drive preview route (HTTP 200), request `Range: bytes=0-15` from the download URL (expect HTTP 206 and `%PDF`), and verify the document cover/edition and Drive filename.
5. Preview goes directly to the Drive preview URL in a new tab. Download uses `GET /api/catalogues/[id]/download`, which allowlists the JSON record, streams the Drive file, and sets a human-readable `Content-Disposition` filename. If Drive blocks/moves the file, the endpoint returns a friendly error page.
6. No original brand-logo assets were supplied; do not create fake manufacturer logos. Current cards use brand text.

## Publish the prepared site changes
1. Apply the current source bundle under repository directory `Kreations-Hardware/` on a reviewable branch.
2. Confirm `/products`, product/category detail routes, `/admin`, `/admin/login` and `/api/admin/*` are absent. Header/footer/homepage have no product-browsing links.
3. Run `npm ci && npm run typecheck && npm run lint && npm run build`.
4. Commit and merge/push the approved source, including the curated 24-entry JSON index, to `main` through a GitHub-capable workflow. Do not paste a PAT or password into chat.
5. Because automatic Git deployments are disabled, manually deploy the new `main` commit to Vercel using root directory `Kreations-Hardware` (or enable Git-triggered deployments first).
6. Verify public routes, all 24 card records, alphabetic/search/year/type/brand filters, each preview, each per-file download filename, and 404s for removed product/admin paths on `https://kreations-hardware.vercel.app/`.

## Production data and lead handling
1. Provision managed PostgreSQL. Set `DATABASE_URL`, `DATABASE_SSL=true`, `DATABASE_SSL_VERIFY=true`; apply `db/migrations/0001_init.sql` using a controlled migration connection.
2. Configure a verified Resend sender and recipient: `RESEND_API_KEY`, `ENQUIRY_NOTIFICATION_EMAIL`, and `ENQUIRY_FROM_EMAIL`. With no admin inbox, test that a saved enquiry reaches the approved business inbox. Alternatively establish an approved database access process.
3. Set `NEXT_PUBLIC_SITE_URL=https://kreations-hardware.vercel.app` for canonical metadata if needed; Vercel's production URL fallback currently resolves to this alias.
4. Optional WhatsApp: set `NEXT_PUBLIC_WHATSAPP_NUMBER` only after confirming the international number.
5. Do not enable live form submissions until persistence, notification/access to leads, privacy notice, retention policy and business contact path are approved.

## Environment policy
- **Development:** local JSON fallback for enquiry testing; no admin or product browsing interface.
- **Staging:** separate database, protected deployment, non-sensitive QA enquiries.
- **Production:** PostgreSQL required; local filesystem writes disabled; database/email secrets managed in Vercel; no admin dashboard or product menu.

## Backups, migrations and monitoring
- Schedule encrypted database backups; establish retention and restore tests.
- Apply migrations as a controlled deployment step, not on public request startup.
- Monitor Vercel build/function errors, database connectivity, Resend failures and form conversion without logging secrets or message contents to general logs.
- `GET /api/health` reports configuration booleans; it is not a database connectivity check.

## Production-readiness blockers
The current catalogue/no-admin source is deployed and its public catalogue/download routes passed smoke checks. One link (Kreations Hardware Legs) still needs the promised QR rescan; the other 23 supplied Drive links passed anonymous PDF checks. Production PostgreSQL, lead notification/access, verified business data, privacy/legal approval and visual browser QA remain outstanding. Automatic Git-triggered deployment creation is disabled, so future releases require a manual Vercel deployment.
