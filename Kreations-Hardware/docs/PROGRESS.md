# Progress log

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

### Not tested / launch blockers
- No browser binary/automation runtime was available. Responsive visual inspection, keyboard walkthrough, contrast evaluation, reduced-motion rendering, real WebGL failure/context loss, touch gestures, image loading and PDF/QR display still need browser QA on desktop/mobile.
- Production DB/migration, production admin secrets, Resend delivery, shared rate-limit/WAF, uploaded PDFs, original logo, product/brand source materials, legal/contact identity and social/WhatsApp destinations are not configured/verified.
- A matching Vercel project exists, but no custom canonical domain is configured/approved. The current live preview runs from the production build on the workspace only; the existing Vercel deployment belongs to the README-only initial commit, not this showroom.

### Current known issues
- Product/brand/catalogue records remain empty intentionally; only category-level discovery is populated.
- Admin login is disabled in the current preview until approved `ADMIN_PASSWORD` and `ADMIN_SECRET` are configured.
- Production enquiry/content writes require persistent PostgreSQL; the development preview uses local JSON only.
- Process-local rate limiting is not suitable for multiple serverless instances; replace with shared storage/WAF before launch.
- No media-upload pipeline; admin accepts approved URL/site paths.
- A privacy notice and retention schedule need business/legal approval before production data collection.

## 2026-11-29 — Repository and Vercel handoff update

- User supplied `https://github.com/Sal1243/Kreations-Hardware.git` and asked for a commit/deployment.
- Read-only clone confirmed remote `main` contains only `README.md` at initial commit `2147d5e`; showroom files are not in that remote.
- Vercel lookup now finds the matching `kreations-hardware` project linked to this repo and `main`. Project Git-triggered deployment is disabled; manual deployment must follow the site commit.
- GitHub connector lookup returned `unsupported`; no GitHub CLI, token environment variable, SSH agent or Git credential helper is available to this workspace. No push/commit was made. The current remote branch must not be deployed as the showroom because it lacks the app.
- Vercel project currently has no PostgreSQL/admin/email configuration. In production-style mode, enquiries return 503 without a DB and admin login is disabled without secrets.
- No custom domain is configured/approved. Canonical `NEXT_PUBLIC_SITE_URL`, persistent database and lead handling are required before production launch.
- The user's earlier request to remove admin and focus on a 3D landing page was not answered after clarification; current code retains the private admin and multi-page routes. Confirm before committing/deploying that scope.
- The user-reported `https://kreations-hardware.vercel.app/` 404 was diagnosed via Vercel: the alias points to a `READY` deployment of the README-only commit `2147d5e`; project framework is unset (`null`). Vercel build events explicitly warn that output contains no `functions`, `static`, or `services` directory and no deployable files were prepared. This is an empty-source/build configuration issue, not a route bug in the tested workspace app.
