# Progress log

## 2026-11-29 — Markdown-only catalogue replacement implemented (current authoritative state)

### Completed locally
- The sole active catalogue/product/brand source is `/home/user/uploads/KH_WHOLESALE_ALL_BRANDS_catalogue.md` (4,946,460 bytes; SHA-256 `1ea56f5f204ca8f4f85971cbb53d9d393134547c7a1fa603263ebdda7a77add6`). The exact copy is under `public/catalogues/`; all four embedded page PNGs were extracted byte-for-byte to `public/images/kh-wholesale-catalogue-page-01.png` through `-04.png` for full-page display. No OCR/QR decoding or standalone QR links were made.
- Replaced `/catalogues` with a four-page source preview and a download of the original Markdown (.md, not PDF). Search now returns only static metadata for that file. `/brands` leads to the original artwork page; individual brand-slug pages return 404.
- Cleared `data/catalogues.json` to `[]`; removed the prior PDF card/browser components, Google Drive download API route, and link-check script. `/api/public-content` returns no structured brand entries and only the new catalogue metadata.
- Rebuilt `/home/user/kreations-hardware-no-admin.zip` as the current review/publish bundle (103 files; ZIP integrity passed). It includes the exact Markdown source and four page images, has an empty catalogue JSON, and excludes the retired PDF route/components and admin/product routes. Removed the stale older `kreations-hardware-source.zip` archive.
- Updated home/about/wholesale/contact copy and active handoff docs to describe the single Markdown source. Existing logo and social links were left unchanged; WhatsApp remains unconfigured. No unrelated Vercel/database configuration was changed.
- `npm run build`, `npm run typecheck`, and `npm run lint` pass. The first typecheck after route removal referenced stale generated `.next` types; rebuilding refreshed those types and typecheck then passed.
- Production-start smoke tests on port 3104: `/`, `/catalogues`, `/about`, `/wholesale`, `/contact`, `/sitemap.xml`, `/robots.txt`, `/api/health`, `/api/public-content` returned 200; `/brands` redirected to `/catalogues#brand-logos`; an individual brand slug and the retired `/api/catalogues/[id]/download` returned 404. The API has `brands:[]` and one active catalogue.
- Download smoke test returned the full 4,946,460-byte Markdown copy with matching SHA-256. All four static page images returned 200 and matched their extracted workspace bytes exactly. `data/catalogues.json` is empty.

### Not completed / external blockers
- Production is **not updated**. Vercel project `kreations-hardware` remains on deployment `dpl_Be6ydzgyZCR9zyRxH6pubr2iqP6s`, GitHub `main` commit `ca50bc86750f2d9f83837b89012d7a613a17b798`, `READY`/`PROMOTED`. The replacement is local only; Git-triggered Vercel deployments are disabled, workspace has no Git metadata/remote, and no GitHub write path is available. No deployment was created.
- WordPress media/list/search calls returned `invalid_site`; no WordPress library or separate knowledge base was inspected or changed.
- Old individual PDFs were external Google Drive files. No Drive connector is connected; remote files were not deleted, although active site records/routes no longer reference them.
- Production health reported `persistenceConfigured:false`; no database catalogue store was connected or cleared.

Entries below this section are historical notes. Any old counts, Drive IDs, catalogue names, edition corrections, PDF claims, or per-brand listings below are superseded and are not active sources. Do not use them to answer product, brand or catalogue questions.


## 2026-11-29 — B2B showroom implementation and QA milestone

### Completed
- Inspected workspace: no starter repository or uploaded `KH WHOLESALE ALL BRANDS PDF.pdf` was present.
- Checked connected services: WordPress reads returned `invalid_site`; no source content was accessible. After the user supplied the GitHub URL, a matching Vercel `kreations-hardware` project linked to that repo/main was found.
- Implemented the Next.js 15 / React 19 / TypeScript multi-route B2B corporate showroom, local assets, PostgreSQL migration, API handlers, admin dashboard and handover docs.
- Implemented six categories derived from the brief only. No product SKUs, brands, catalogues, prices, specs, contact facts or legal identity were fabricated.
- Added explicit visible labels for generated environment/material art; removed an unsupported millimetre measurement from the illustrative 3D study.
- Integrated `LazyHardwareViewer` into home/category storytelling; keyboard arrow-key rotation, pointer drag, on-demand rendering and CSS WebGL fallback are implemented. `prefers-reduced-motion` is respected by the intro, scroll parallax and reveal/route effects.
- Added configurable canonical-origin resolution for metadata, sitemap and robots: approved site URL first, Vercel deployment host next, validated request origin for previews/local development.
- Added and fixed enquiry honeypot behavior and admin slug fallback found during API testing.
- Implemented category/manufacturer/product/catalogue discovery, product galleries/resources, PDF preview/download, optional HTTPS QR destinations, contact/wholesale/product/quote forms, verified WhatsApp/social opt-ins, admin settings/content/enquiry tools and optional Resend notification.
- Production persistence fails closed without PostgreSQL; development JSON persistence only.

### Automated checks — 2026-11-29
- `npm run typecheck`: passed.
- `npm run lint`: passed.
- `npm run build`: passed; all app/API/system routes compiled. Homepage and product-detail first-load bundles: 116 KB.

### Development API / route smoke — 2026-11-29
- Public routes `/`, `/about`, `/products`, `/products/smart-locks`, `/brands`, `/catalogues`, `/wholesale`, `/contact`, `/admin/login`, `/api/health`, `/api/public-content`, `/sitemap.xml`, `/robots.txt`: all HTTP 200.
- Enquiry validation: malformed request HTTP 400; honeypot request HTTP 200 without persistence; valid quote request HTTP 201.
- Admin API: unauthenticated content HTTP 401; wrong password HTTP 401; local QA login HTTP 200; authenticated content/enquiry reads HTTP 200; enquiry status update HTTP 200.
- Admin content: temporary category, manufacturer, product and catalogue records all created/deleted successfully; verified QR URL/catalogue URL validation, invalid settings email rejection (HTTP 400), publication gating, dependency-safe deletion and omitted-slug generation.
- Admin could read the saved test lead and its requested type/multiple product interests; all test data restored. `data/enquiries.json` is `[]`; `data/catalog.json` contains only the six brief-derived categories and blank settings.
- Local sitemap/robots resolve to `http://localhost:3000` as expected. Forwarded HTTPS preview host resolved correctly in both metadata and sitemap/robots.
- No cart, checkout, payment, shopping-account, order or transaction routes/tables/APIs were found.

### Production-build smoke — 2026-11-29
- All public routes, `/admin/login`, sitemap, robots, health and public-content returned HTTP 200 from `next start`.
- Health returned `persistenceConfigured:false`, `adminConfigured:false`, `ecommerce:false` with no secrets/database set.
- Valid enquiry without production PostgreSQL returned HTTP 503; admin login without secrets returned HTTP 503. No false success or test data persisted.
- Forwarded HTTPS preview host resolved correctly in sitemap and robots.

### Not tested / launch blockers (initial implementation checkpoint; see latest status at end of this log)
- No browser binary/automation runtime was available. Responsive visual inspection, keyboard walkthrough, contrast evaluation, reduced-motion rendering, real WebGL failure/context loss, touch gestures, image loading and PDF/QR display still need browser QA on desktop/mobile.
- Production DB/migration, production admin secrets, Resend delivery, shared rate-limit/WAF, uploaded PDFs, original logo, product/brand source materials, legal/contact identity and social/WhatsApp destinations are not configured/verified.
- A matching Vercel project exists, but no custom canonical domain is configured/approved. The current live preview runs from the production build on the workspace only; the existing Vercel deployment belongs to the README-only initial commit, not this showroom.

### Current known issues (as of latest entry)
- The source tree now has a 24-entry catalogue library; 23 Drive IDs returned PDF responses and one Legs catalogue link is pending a QR rescan. PDF binaries remain on Drive; the Drive connector is still disconnected.
- Godrej Safes and Hafele source editions differ from the supplied listing labels. The UI uses source-verified July 2026 and June 2026 editions, with original labels retained in `suppliedTitle`.
- The source has no admin or product browsing routes, but the current live Vercel deployment still serves the older code until the latest source is published and manually redeployed.
- `npm run typecheck`, `npm run lint` and `npm run build`, plus local production route/download smoke tests, pass for the current source.
- Production enquiry writes require persistent PostgreSQL; without an admin inbox, configure verified email notifications or an approved database access process for lead visibility.
- Process-local rate limiting is not suitable for multiple serverless instances; replace with shared storage/WAF before launch.
- A privacy notice and retention schedule need business/legal approval before production data collection.

## 2026-11-29 — Repository/Vercel diagnosis (initial state, now fixed)

- User supplied `https://github.com/Sal1243/Kreations-Hardware.git` and asked for deployment to the existing Vercel project.
- An earlier read-only check saw the initial README-only commit `2147d5e`; the Vercel alias then pointed to an empty deployment and returned 404. GitHub connector is unsupported here and no GitHub write credential is available, so no commit/push from this workspace was made.
- A later read-only check found `main` advanced to `4330c3c877bd998eaa728f1cf0a6a3be51ede962` (`Add files via upload`). The Next.js app is in `Kreations-Hardware/`.
- Vercel project `kreations-hardware` is linked to the supplied repo and production branch `main`; Git-triggered deployment creation is disabled.
- The user chose to remove admin entirely. The current published `main` still contains `/admin` routes, with no admin credentials configured. Verified live `/admin` redirects to `/admin/login` (HTTP 200); health reports `adminConfigured:false`. A tested no-admin source patch is prepared locally but not live until pushed and redeployed.

## 2026-11-29 — Main branch deployed to production

- Updated Vercel project settings: Next.js, root `Kreations-Hardware`, install `npm ci`, build `npm run build`.
- Manually deployed exact commit `4330c3c877bd998eaa728f1cf0a6a3be51ede962` as production deployment `dpl_ChQ6j4LaajXCAF1MGWAhrBpaPtk3`.
- Vercel build succeeded with Next.js 15.5.29; deployment is `READY` / `PROMOTED`. Alias `https://kreations-hardware.vercel.app/` is assigned and returns HTTP 200.
- Production HTTP smoke checks: `/`, `/about`, `/products`, `/brands`, `/catalogues`, `/wholesale`, `/contact` all returned HTTP 200.
- `GET /api/health` returns `status:ok`, `persistenceConfigured:false`, `adminConfigured:false`, `ecommerce:false`. PostgreSQL and admin credentials are not configured; live enquiry/content writes and admin login are unavailable until the user approves/configures them. Email notifications are unconfigured too.
- No production PostgreSQL migration, user-provided business/product source material, verified contacts/legal/privacy approval, or browser/mobile/WebGL QA was completed. Deployment is live but not lead-ready or a fully approved business launch.
- Git-triggered deployments remain disabled, so later pushes to `main` will not auto-deploy. Follow-up source edits also require GitHub write access, which this session does not have.

## 2026-11-29 — No-admin source patch prepared

- The user explicitly chose to remove admin entirely. Removed `app/admin/`, `app/api/admin/`, `components/AdminLogin.tsx`, `components/AdminPanel.tsx`, `lib/auth.ts` and `docs/ADMIN_GUIDE.md` from the prepared source.
- Removed admin-specific dashboard/login CSS, the footer login link, admin environment variables, admin health flag and content/enquiry mutation API helpers. Public content is read-only from reviewed source/database updates; public enquiry submission remains fail-closed without PostgreSQL.
- Updated README, architecture, API, security, deployment and QA docs to the no-admin scope.
- `npm run build`: passed; route manifest contains only public pages and `/api/enquiries`, `/api/health`, `/api/public-content`.
- `npm run typecheck`: passed after rebuilding `.next` to clear stale route types. `npm run lint`: passed.
- Production-start smoke test on the prepared build: public pages returned 200; `/admin`, `/admin/login`, `/api/admin/login`, `/api/admin/content`, and `/api/admin/enquiries` returned 404; `/api/health` no longer exposes `adminConfigured` and reports `persistenceConfigured:false`.
- Packaged the ready-to-apply source tree as `/home/user/kreations-hardware-no-admin.zip` (77 files; 596,671 bytes; no secrets, admin routes, dashboard code, or dependency/build folders).
- No GitHub commit/push or Vercel deployment was made for this patch. The live site remains on deployment `dpl_ChQ6j4LaajXCAF1MGWAhrBpaPtk3` until the prepared bundle is published and manually redeployed.

## 2026-11-29 — Catalogue-first, no-product-browsing source prepared

- Continued the no-admin source patch to meet the user's full navigation/content request: removed `app/products/`, `ProductBrowser.tsx`, `ProductGallery.tsx`, and `CategoryCard.tsx`; public sitemap has no product/category URLs and public-content API returns only published brands and catalogues.
- Reworked manufacturer detail to list only separately named PDF catalogues (each has its own preview/download actions), rather than product lists. Updated manufacturer-directory copy, catalogue/contact/wholesale forms and homepage/footer copy to foreground the catalogue library and B2B enquiries.
- Removed the stale `categories` prop from `app/layout.tsx`'s `SiteFooter` call. Reviewed public routes, header search, footer, homepage, sitemap and content API for product browsing paths; none remain. Free-text enquiry still accepts a visitor's hardware/catalogue interest, not a browseable product list.
- Removed products/categories from the sitemap and public-content response. No commerce or admin routes were added. No product browsing pages or dedicated components remain in `app/` or `components/`.
- Google Drive connector was rechecked and is `disconnected`. No catalogue PDF is present in `public/` or the workspace; `data/catalog.json` still has zero catalogue records and zero brand records. The catalogue UI is ready for one source-derived entry per real PDF, but user documents have not been imported, split or named.
- Updated README, project/technical/business/product requirements, deployment, API/SEO/security/test/asset/risk/decision documentation to reflect B2B catalogue-only public discovery and the unavailable Drive PDFs. No invented catalogue titles or documents were introduced.
- `npm run lint`: passed. `npm run build`: passed. `npm run typecheck`: initially reported stale `.next/types` references to the deleted product pages; after the production build refreshed generated types, `npm run typecheck` passed.
- Production-start smoke test of the local build: `/`, `/about`, `/brands`, `/catalogues`, `/wholesale`, `/contact`, `/api/health`, `/api/public-content`, `/sitemap.xml` and `/robots.txt` returned 200; `/products`, `/products/smart-locks`, `/admin`, `/admin/login` and `/api/admin/content` returned 404. Sitemap contained no `/products` route; public content keys were only `brands` and `catalogues`; health retained `ecommerce:false` and `persistenceConfigured:false`.
- The source patch remains local only. No Git commit/push or Vercel redeploy was made. The live Vercel site continues to serve the earlier deployment until an approved bundle is published and manually redeployed.
- Remaining blocker for the user's specific catalogue request: connect Google Drive in this conversation or upload all source PDFs. Once accessible, publish each as a separately named PDF; if there is one master file, inspect it and confirm page boundaries/titles before splitting.
- Rebuilt `/home/user/kreations-hardware-no-admin.zip` from the tested source, catalogue JSON and current docs (76 files; 606,830 bytes). ZIP integrity passed; it includes `data/catalogues.json` and `scripts/check-catalogue-links.mjs`, and excludes `node_modules`, `.next`, removed product/admin routes and placeholder PDFs. The ZIP is a source bundle for review/publishing, not a live deployment.

## 2026-11-29 — Drive catalogue library integrated in source

- The user supplied a 24-entry catalogue directory with 23 Google Drive file IDs; added each source record to `data/catalogues.json`. The missing “Kreations Hardware Legs 2025–26” QR URL is explicitly `pending`; no ID was inferred.
- Added `lib/catalogue-library.ts` for typed data/URL/filename derivation and reusable `components/CatalogueCard.tsx`. The new `/catalogues` page uses the exact requested title/subtitle and provides 24 complete-document cards, type/year/edition labels, PDF badges, alphabetical brand browsing, search, brand/year/type filters, clear/reset states, direct new-tab Drive previews and pending-link fallback.
- Added a same-origin allowlisted download proxy at `/api/catalogues/[id]/download`. It streams only known catalogue IDs, forwards byte ranges, sets a brand/title-derived `Content-Disposition` filename, rejects unexpected HTML/content types and returns a helpful error page for unavailable/pending files. Tested with every available record: local proxy returned HTTP 206, `%PDF-` bytes and a human-readable `.pdf` filename for 23 files. Pending and unknown IDs return 404 help pages.
- Wired the catalogue-derived alphabetical brand directory into `/brands`, brand detail pages, home catalogue count and `/api/public-content` search. `/sitemap.xml` now includes the 18 supplied brands. No manufacturer logo files were supplied, so the cards show their brand names typographically without fabricated logos.
- Reusable QA script `scripts/check-catalogue-links.mjs` and `npm run check:catalogue-links` added. Run passed for all 23 available links: Drive preview HTTP 200; ranged download HTTP 206 with `%PDF-` signature. The source file IDs remain on Drive; PDFs were not copied into the repo. The Drive app connector is still disconnected.
- Inspected linked PDFs where supplied edition labels conflicted: Godrej Safes linked file/footer is July 2026 (`JULY-2026/V8`) rather than “2025 (April)”; Hafele linked cover/version is June 2026 rather than “Effective 1 Feb 2026”. Display editions were corrected to the accessible PDFs and original user labels kept in `suppliedTitle`. OZONE Safe & Lock cover says MRP effective 1 March 2026, so that record is type-filtered as `MRP List`.
- User-supplied Drive filenames/content also identify some other lists as MRP; those entries are categorized `MRP List` while retaining the provided customer-facing titles where their edition is consistent. The missing Legs rescan remains an explicit unresolved link.
- `npm run typecheck`: passed. `npm run lint`: passed without warnings. `npm run build`: passed and route manifest contains the new `/api/catalogues/[id]/download`; no product/admin routes.
- Local production smoke on port 3102: public routes, `/api/public-content`, sitemap, robots and 18 sample brand routes returned 200; `/products`, `/products/*`, `/admin`, `/admin/login`, `/api/admin/content` returned 404. Catalogue page server-rendered 24 cards; public content returns 24 catalogues/18 brands and no products/categories; sitemap has no product paths.
- No browser executable/automation is installed, so visual desktop/mobile review and in-browser filter interaction checks remain untested. Source is not pushed or live; current Vercel deployment remains older. The production local preview process is running as “Catalogue library preview” on port 3102.
- Remaining customer decisions: provide the QR-rescanned file ID for Kreations Hardware Legs; confirm the PDF-verified Godrej/Hafele edition corrections (or send replacement IDs if the intended PDFs differ). After any record change, rerun link checks/build and regenerate the source ZIP. GitHub publish/manual Vercel deployment, database/lead notification, privacy approval and browser QA remain outstanding.

## 2026-11-29 — Vercel deployment request checked; source handoff required

- User asked to deploy the catalogue library to Vercel. Refreshed the connected Vercel project `kreations-hardware` (`prj_MOBgO5I6WZEShYDvgxDfZTwS3rYs`): root remains `Kreations-Hardware`, Git source is `Sal1243/Kreations-Hardware` branch `main`, but Git-triggered deployments are disabled.
- Vercel reports latest production deployment `dpl_91pHKo5LXsXWutrM63DH2ECrV97C` is `ERROR` from GitHub SHA `c5a956b34a185c099dd927b51e62c6b71cc5f884`; its build fails because `app/api/admin/content/route.ts` imports missing `saveBusinessSettings` from `lib/repository.ts`. That repository version also contains the old admin route. We did not promote or create another deployment.
- Production alias `https://kreations-hardware.vercel.app/` still resolves to the previous `READY`/`PROMOTED` deployment `dpl_ChQ6j4LaajXCAF1MGWAhrBpaPtk3`. Live HTTP checks confirm `/products` returns 200 and `/admin` redirects to `/admin/login`; live `/api/health` reports `adminConfigured:true`, `persistenceConfigured:false`, `ecommerce:false`. The catalogue library/no-admin source is not live.
- The tested local source archive contains the fixed catalogue library and removes the admin/product routes; it is not published to the linked GitHub repo. The Vercel connector can deploy a Git source or a file payload; this session has no GitHub write access and the full Next.js source/binary asset set cannot be safely uploaded through the current connector as a small text payload. No credentials or admin settings were changed.
- Deployment next step: publish the reviewed ZIP contents to `Kreations-Hardware/` on the linked GitHub `main` (or provide GitHub write access), run CI checks there, then trigger a manual Vercel production deployment and smoke-test the alias. Do not deploy the current broken `c5a956` source as-is.

## 2026-11-29 — New production deployment verified

- On follow-up, Vercel already showed a newer GitHub `main` deployment promoted to production: `dpl_8QRFG49ZPRExaXob5V379H2V6CgG`, source commit `4c57cd8884fc346bd996b59b3fa7942fbd996ea6`, alias `https://kreations-hardware.vercel.app/`. We verified it rather than creating a duplicate deployment.
- Compared the current public GitHub project tree under `Kreations-Hardware/` against the reviewed archive. App source, assets and non-Markdown project files match; archive-only tree differences are `.env.example` and `.gitignore`.
- Production smoke tests: `/` and `/catalogues` return 200; catalogue page renders 24 documents, 23 available and 1 pending, across 18 brands. All 23 linked same-origin PDF download routes return HTTP 206, valid `%PDF-` signatures and descriptive `.pdf` filenames. The pending Legs and unknown document download routes return 404. `/products`, `/products/example`, `/admin`, and `/api/admin/content` return 404.
- `/api/health` returns `status: ok`, `persistenceConfigured: false`, `ecommerce: false`. Browser-based visual/responsive interaction QA remains unavailable; one catalogue link still awaits the QR rescan. Production database and enquiry lead handling remain unconfigured.

## 2026-11-29 — User-supplied Kreations Hardware logo integrated

- Added the uploaded transparent logo (`/home/user/uploads/logo.png`) to `public/images/kreations-hardware-logo.png`; removed unused transparent canvas margins and resized the web asset to 1800 × 780 while preserving the supplied colors and transparency.
- Replaced the temporary text lockup with a responsive `next/image` BrandMark in the shared header, footer and cinematic welcome intro. Header uses a dark backing for contrast with the supplied white-and-gold artwork; removed the intro's duplicate monogram and footer's duplicate tagline.
- Updated README, brand reference, asset inventory, design direction, architecture and contributor notes to record the supplied logo and distinguish it from manufacturer logos, which remain unavailable.
- `npm run typecheck`, `npm run lint`, and `npm run build` all pass. Local production smoke checks show `/`, `/catalogues` and `/brands` return 200, the logo image/Next image optimizer return 200, and removed `/products` and `/admin` routes remain 404.
- Local updated-logo production preview is running on port 3103. No browser binary is available for screenshot-based responsive QA.
- The current Vercel production deployment still uses the prior GitHub commit and does not include this logo. GitHub connector is unsupported in this session and the workspace has no Git remote; deployment requires publishing the refreshed source bundle to the linked repository and triggering Vercel's manual production deployment. No Vercel deployment was created for the logo change.

## 2026-11-29 — Production redeploy verified; header logo backdrop refined

- The manual Vercel production deployment `dpl_EQyxcatvotvJS6wZbT4qs3v3B3z6` completed `READY`/`PROMOTED` from GitHub `main` commit `98251504f2d4eb4cda859f9e7aa9605a12a81094`; the existing `https://kreations-hardware.vercel.app/` alias is preserved. Production routes `/`, `/catalogues`, `/brands`, and the logo PNG returned 200; the PNG matches the supplied local asset.
- Diagnosed the visually harsh logo rectangle: the original PNG is genuinely transparent; the rectangle came from `.site-header .brand-mark--header` CSS.
- Local styling now removes that backing and uses a charcoal sticky header with coordinated light navigation and controls, letting the transparent white-and-gold logo blend into its surroundings. Local preview runs on port 3103.
- `npm run typecheck`, `npm run lint`, and `npm run build` pass. The style refinement is not yet in production: the workspace is detached from Git metadata and the production project deploys from GitHub `main`, so the updated CSS must be published to that repository before a new manual production deployment.

## 2026-11-29 — Footer links, single-PDF scope, latest Vercel status

- Added the user's Instagram and Facebook URLs to the footer. WhatsApp icon/link is wired to `NEXT_PUBLIC_WHATSAPP_NUMBER` and remains hidden until the user supplies a verified number.
- User clarified the catalogue should show one master PDF that they will supply, not a merge of the existing 23 available Drive PDFs. The pasted content is a text index with 24 individual Drive links, not the actual single master PDF or its link. The incorrect 23-file draft and downloaded source copies were deleted.
- User asked to redeploy. Vercel now shows `dpl_Be6ydzgyZCR9zyRxH6pubr2iqP6s`, source commit `ca50bc86750f2d9f83837b89012d7a613a17b798`, as `READY`/`PROMOTED` on `https://kreations-hardware.vercel.app/`. Production `/`, `/catalogues`, `/brands`, and logo PNG return 200; the live home page contains both social links and the header CSS has the charcoal background with transparent logo backing.
- GitHub `main` (`ca50bc8`) and the other visible branch `Kreation_hardware` (`9becca9`) contain no PDF file; the shared workspace also has no PDF attachment. Production still lists 24 catalogue records (23 linked and 1 pending). Do not remove current entries or claim the master is deployed until the user provides the actual file location or public Drive URL.
- Next: obtain the PDF attachment or exact link, inspect its actual cover/contents, then replace the visible entries with one master catalogue card and update title/menu copy. WhatsApp configuration remains pending the user's number.
- `npm run typecheck`, `npm run lint`, and `npm run build` pass. The deployed app source for logo CSS, social footer, catalogue page and data matches the current workspace. Workspace has no `.git` metadata/remote.
