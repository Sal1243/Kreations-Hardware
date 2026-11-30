# Project overview

## Product
Kreations Hardware is represented online as a premium wholesale architectural/furniture hardware digital showroom. The site helps trade and project visitors discover verified portfolio information, review resources and submit business enquiries.

## Scope
- Premium corporate website: home, about, product categories and details, manufacturers, brand details, catalogues, wholesale and contact.
- Search/filter for verified products/categories/manufacturers/resources, product galleries/specifications, PDF previews/downloads and verified-resource QR generation.
- Enquiry capture for contact, product, wholesale and quotation requests; secure admin for products, categories, brands, catalogue records, business settings and enquiry status.
- Cinematic welcome, architectural storytelling, parallax/reveal motion, lazy Three.js material study, keyboard/touch-friendly controls, reduced-motion support and responsive fallbacks.
- SEO metadata, origin-aware sitemap/robots, semantic structure, security headers, accessibility basics and deployment documentation.

## Explicit exclusions
No retail/e-commerce: cart, checkout, online payments, shopping accounts, retail order management, purchase history, transactions/payment data or shopping workflows.

## Current source-data status
The business PDF `KH WHOLESALE ALL BRANDS PDF.pdf` was not available under `/home/user`; the workspace began empty. WordPress connector reads failed with `invalid_site`. Six category labels are derived from the supplied brief only. Product/brand/catalogue records, legal details, address, phone, email, social URLs and WhatsApp number remain unverified. AI-generated environment art is clearly labelled illustrative and is not product photography.

## Stack and status
Next.js 15 App Router, React 19, TypeScript, custom CSS, Three.js, GSAP ScrollTrigger, Zod, qrcode and `pg` for PostgreSQL. Local JSON persistence is development-only. As of 2026-11-29, typecheck, lint and optimized production build pass; development route/admin/enquiry smoke tests pass; production-build smoke verifies fail-closed behavior without a DB/secrets. The workspace production-build preview is running on the live-preview port. The user-supplied GitHub repo and matching Vercel project are identified, but remote `main` still contains only its initial README and GitHub write access is unavailable in this session; the showroom has not been pushed or deployed. Production launch is also blocked on database/admin configuration, verified business inputs, privacy approval and confirmed admin scope. Browser-based visual/mobile/3D QA remains outstanding because no browser runtime was available.
