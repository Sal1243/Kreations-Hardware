# Project overview

## Product
Kreations Hardware is represented online as a premium wholesale hardware catalogue library. Visitors browse complete brand PDFs—product catalogues, brochures, price lists and MRP lists—preview each file in a new tab, download the full document with a descriptive filename, and send a business enquiry.

## Scope
- Premium corporate website: home, about, brand directory/details, PDF catalogue library, wholesale and contact.
- Catalogue search by brand/title; alphabetical brand browsing; filters by brand, year and document type.
- Each full PDF has its own brand/title/edition/type, PDF badge, new-tab Drive preview and separate download action.
- Enquiry capture for contact, wholesale and quotation requests. There is intentionally no admin dashboard, content-management API, enquiry inbox API, product browsing interface or product menu.
- Cinematic welcome, architectural storytelling, lazy Three.js illustrative material study, keyboard/touch-friendly controls, reduced-motion support and responsive fallbacks.
- SEO metadata, origin-aware sitemap/robots, semantic structure, security headers, accessibility basics and deployment documentation.

## Explicit exclusions
No individual product listings or product/category pages; products may be referenced by visitors in free-text enquiries. No retail/e-commerce: cart, checkout, online payments, shopping accounts, retail order management, purchase history, transactions/payment data or shopping workflows. No admin interface or authenticated content editor. No fabricated logos or PDF files.

## Catalogue source status
The user supplied 24 catalogue names and Drive file IDs. `data/catalogues.json` now contains 24 entries: 23 working Google Drive links and one Kreations Hardware Legs 2025–26 record explicitly pending QR rescan. Anonymous checks of all 23 supplied links returned HTTP 200 for Drive preview and HTTP 206 with a `%PDF` signature for ranged download. The actual files remain hosted on Drive; they have not been copied into the source tree because Google Drive's connector is disconnected. Cards use the brand names as type, not fake logo art. Two source PDFs differed from the requested list editions, so the user-supplied labels are preserved in `suppliedTitle` while cards show the verified PDF editions: Godrej Safes July 2026 and Hafele June 2026. The source list's other names/types are used and Drive link failures are handled at runtime.

## Other content status
The original logo, legal entity, address, phone, email, social URLs and manufacturer partnership permissions remain unverified. WordPress content was previously inaccessible (`invalid_site`). Generated environment art is clearly labeled illustrative and not product photography.

## Stack and status
Next.js 15 App Router, React 19, TypeScript, custom CSS, Three.js, GSAP ScrollTrigger, Zod, qrcode and `pg` for PostgreSQL. Local JSON persistence is development-only. The prepared source removes admin and product-browsing routes/components, promotes the full catalogue library and adds a same-origin download proxy with access-failure handling. Build/typecheck/lint and local production-route/download smoke checks must be recorded in `docs/PROGRESS.md`. The prepared source has not been pushed or redeployed; the live Vercel deployment remains older. Production enquiries still require PostgreSQL and tested notification/access to leads; privacy/legal approval and browser QA remain outstanding.
