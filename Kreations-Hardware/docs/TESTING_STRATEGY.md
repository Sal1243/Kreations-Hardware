# Testing strategy

## Automated checks
- `npm run typecheck`: strict TypeScript.
- `npm run lint`: ESLint.
- `npm run build`: production compilation.
- API tests: invalid fields, missing fields, honeypot, rate limit, local persistence and production no-database failure.
- Admin tests: unauthenticated rejection, valid login cookie, invalid password, logout, content CRUD, enquiry status updates and settings validation.
- Regression invariant: no `/cart`, `/checkout`, `/shop`, `/account`, `/orders`, `/payments` routes or schema/API models.

## Functional QA
- Header links/search/mobile nav, category/product search and category/manufacturer filters, category and published detail routes, product image gallery, brand directory/detail, catalogue search/filter/preview/download/QR, contact/wholesale/product/quote forms, email/phone/WhatsApp/social actions, admin content edits and lead queue.
- Verify unpublished records do not render publicly and unknown slugs reach a proper 404.

## Visual QA
- Desktop 1440px, laptop 1280px, tablet 768px, mobile 390px and 320px.
- Check overflow, type wrapping, image focal points, admin table scrolling, form labels/focus, contrast, footer placeholders and large text zoom.

## Motion/accessibility/performance QA
- Keyboard/focus; live regions; reduced motion; touch interaction; WebGL creation/context fallback; GSAP cleanup; no continuous render loop; lazy 3D load; check console/errors and Core Web Vitals after deployment.

## Evidence policy
Record test date, browser/device, route, outcome and known issues in `PROGRESS.md`. No tests are marked complete unless actually run; external/production integration tests remain pending without their configuration.
