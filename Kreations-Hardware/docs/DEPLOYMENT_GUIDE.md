# Deployment guide

## Current Git/Vercel status — 2026-11-29
- User-supplied repository: `https://github.com/Sal1243/Kreations-Hardware.git`.
- Latest inspected `main`: `4330c3c877bd998eaa728f1cf0a6a3be51ede962` (`Add files via upload`). Next.js app is under `Kreations-Hardware/`.
- Vercel project `kreations-hardware` (ID `prj_MOBgO5I6WZEShYDvgxDfZTwS3rYs`) is set to Next.js, root `Kreations-Hardware`, install `npm ci`, build `npm run build`.
- Production deployment `dpl_ChQ6j4LaajXCAF1MGWAhrBpaPtk3` from commit `4330c3c` succeeded. `https://kreations-hardware.vercel.app/` is live and returns HTTP 200.
- Automatic Git deployment creation is disabled. This session has not pushed the local source changes.
- The live deployment is still the older version and does not yet reflect the no-admin/no-product browsing patch or the new catalogue library.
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
The live site has not yet been updated with the current local source changes. One catalogue link still needs a QR rescan; all other supplied Drive links passed anonymous PDF checks. GitHub/source publication and manual redeployment remain outstanding. Production PostgreSQL, lead notification/access, verified business data, privacy/legal approval and visual browser QA also remain outstanding.
