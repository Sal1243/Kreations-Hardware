# Testing strategy

## Automated checks
- `npm run typecheck`: strict TypeScript.
- `npm run lint`: ESLint.
- `npm run build`: production compilation.
- Public enquiry API tests: invalid/missing fields, honeypot, rate limit, local persistence and production no-database failure.
- No-admin regression check: `/admin`, `/admin/login` and `/api/admin/*` are absent/return 404; no admin links, auth module, admin env vars or content-management endpoint remain.
- No-product-browsing regression: `/products` and product/category detail paths are absent/404; no product menu, product page links or product search results.
- No-commerce regression invariant: no `/cart`, `/checkout`, `/shop`, `/account`, `/orders`, `/payments` routes or schema/API models.

## Catalogue QA
- Confirm JSON contains all 24 user-supplied entries, 23 unique real file IDs and exactly one pending link with no ID.
- For each available ID, request `https://drive.google.com/file/d/{id}/preview` (expect HTTP 200) and a ranged download request to `https://drive.google.com/uc?export=download&id={id}` (expect HTTP 206 and bytes beginning `%PDF`).
- Verify visible name/edition against source PDF; currently Godrej Safes is July 2026 and Hafele is June 2026, not the supplied list labels. OZONE Safe & Lock PDF says MRP effective March 1, 2026.
- Local smoke test `GET /api/catalogues/{id}/download` with a byte range; expect PDF bytes, HTTP 206 and the human-readable `Content-Disposition` filename. Check a pending ID returns a branded page without making an outbound Drive request; unknown IDs return 404.
- Each catalogue card is one document, uses a new-tab preview, and the corresponding download action maps only to that ID. No false placeholders or cross-wired links.
- Search by brand/title; filter brand/year/type; select an A–Z brand; clear filters; confirm undated edition filter works.
- Verify Google permission failures show a useful return/contact path rather than serving HTML as PDF. Re-check live Drive access before and after deployment.

## Functional QA
- Header links/search/mobile nav, manufacturer directory/detail, catalogue library, contact/wholesale/quote forms, email/phone/WhatsApp/social actions.
- Verify unpublished manufacturer records do not render publicly and unknown slugs reach a proper 404.
- With PostgreSQL configured, verify an enquiry persists; with verified Resend configuration, verify notification delivery. Production submissions must fail closed without persistence.

## Visual QA
- Desktop 1440px, laptop 1280px, tablet 768px, mobile 390px and 320px.
- Check overflow, type wrapping, image focal points, form labels/focus, contrast, catalogue card actions, footer placeholders and large text zoom.

## Motion/accessibility/performance QA
- Keyboard/focus; live regions; reduced motion; touch interaction; WebGL creation/context fallback; GSAP cleanup; no continuous render loop; lazy 3D load; check console/errors and Core Web Vitals after deployment.

## Evidence policy
Record test date, browser/device, route, outcome and known issues in `PROGRESS.md`. No tests are marked complete unless actually run; production database/notification and browser visual QA remain pending without their configuration/browser.
