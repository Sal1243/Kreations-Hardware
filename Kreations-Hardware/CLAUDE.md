# Kreations Hardware — project context

## Purpose
Build a premium, accessible B2B corporate website and digital catalogue showroom for Kreations Hardware. Visitors should find separately named, verified PDF catalogues, preview or download each one, and contact the wholesale team.

## Non-negotiable business constraints
- **No e-commerce.** Do not add a cart, checkout, payment gateway, retail customer account, retail order management, purchase history, transaction/payment data or shopping API.
- **No admin.** The user chose to remove the dashboard entirely. Do not add or restore admin pages, admin APIs, content-management endpoints, admin credentials or an enquiry inbox. Publish verified content only through reviewed source/database changes unless the user explicitly changes this decision.
- **No product browsing pages or product menu.** Keep `/products` and product/category detail routes out of the site navigation and sitemap. The catalogue library is the public discovery surface; each PDF must have its own verified name, preview and separate download link.

## Technology stack
- Next.js App Router 15, React 19, TypeScript.
- Custom CSS design system in `app/globals.css` (no remote font or CSS dependencies).
- Three.js for a lightweight illustrative hardware/material study, lazily mounted near the viewport and never presented as a real SKU or specification.
- GSAP + ScrollTrigger for the architectural scroll storytelling section.
- PostgreSQL via `pg` in production; JSON file persistence is intentionally limited to local development.
- Zod validation for public enquiry submissions.

## Architecture conventions
- Public routes live under `app/`; public handlers under `app/api/`.
- Shared UI lives under `components/`; business types and storage helpers live under `lib/`.
- Catalogue entries live one per complete document in `data/catalogues.json`. Each record stores the supplied Drive file ID, human-readable brand/title/edition/type, year filter values and link status. Preview URLs point to Drive's PDF preview; downloads stream via `/api/catalogues/[id]/download` to set a useful filename and handle access failures.
- Do not create individual product listings, product prices, fake logos, fake PDFs, or missing links. `Kreations Hardware Legs 2025–26` is listed as pending a QR rescan and has no preview/download action until its actual ID is supplied.
- Two labels were corrected to match accessible source editions: Godrej Safes July 2026 and Hafele June 2026. Their original supplied labels are preserved in `suppliedTitle` within the JSON for traceability.
- `db/migrations/0001_init.sql` is the production PostgreSQL schema. Apply it before enabling production enquiry writes.
- Public form data is validated server-side, persisted to PostgreSQL (production) or JSON files (local development), and can optionally trigger a Resend notification.
- Use same-origin relative URLs from browser code. Never call `localhost` from browser-facing code.

## Design conventions
- Three environments: cinematic charcoal/brass; architectural interior; warm ivory editorial.
- Tokens are in `:root` in `app/globals.css`. Keep spacing, typography, surfaces and focus styles consistent.
- Use the existing type scale (system sans + Georgia serif) and locally stored project visuals. Avoid network fonts and unlicensed stock.
- Use the user-supplied official logo at `public/images/kreations-hardware-logo.png` through `components/BrandMark.tsx` for shared brand placements. Never fabricate manufacturer marks.
- Generated architectural images are illustrative environment art only, never evidence of a product, brand or specification.

## Motion standards
- Motion must have a communication or orientation purpose.
- Honor `prefers-reduced-motion`; keep touch and keyboard paths usable.
- Lazy-load heavy visual modules; keep the 3D study on-demand/on visible screen and render on demand rather than continuously.
- Clearly label illustrative material visualizations.
- Avoid motion on forms or conversion-critical interactions that would slow task completion.

## Business constraints and missing inputs
The user supplied 24 catalogue records with 23 Google Drive file IDs. All 23 preview endpoints returned HTTP 200, and ranged download endpoints returned HTTP 206 with a `%PDF` signature; no PDF binaries were copied locally. Google Drive connector access is still disconnected, so the files were tested as anonymous HTTPS links rather than imported. The Kreations Hardware Legs 2025–26 link is still pending a QR rescan. No approved manufacturer logo files were supplied; the UI uses brand names as text. The user has now supplied the official Kreations Hardware logo, integrated at `public/images/kreations-hardware-logo.png`. WordPress previously returned `invalid_site`. Brand guidelines, address, contact details, social URLs and privacy approval remain unverified. See `docs/ASSET_INVENTORY.md` and `docs/RISK_REGISTER.md`.

## Important commands
- `npm run dev` — local development (`0.0.0.0:3000`).
- `npm run typecheck` — TypeScript.
- `npm run lint` — ESLint.
- `npm run build` — production build.

## Coding standards
- Strict TypeScript; prefer explicit business types and server validation.
- Keep database and email-provider secrets server-side; never ship secrets in `NEXT_PUBLIC_*` variables.
- Validate/sanitize input before persistence; validate external URLs as HTTPS.
- Do not remove or rename project files without understanding their role.
- Avoid duplicate animation libraries and unnecessary render loops.
- Keep routes responsive and navigable by keyboard. Every CTA must have a real action.
- Use `Link` for internal navigation and native `mailto:`/`tel:` only for verified data.

## Workflow
1. Review `docs/PROGRESS.md` and `docs/DECISIONS.md` before major changes.
2. Update documentation alongside behavior changes.
3. Run typecheck, lint and production build after meaningful edits.
4. Test catalogue search, per-PDF preview/download, public routes, enquiry validation, absence of product/admin routes, mobile layout, reduced motion, WebGL fallback and no-e-commerce invariants.
5. Do not claim production readiness until PostgreSQL, lead notification/access, verified PDFs/content, privacy approval and Vercel target are configured and tested.
