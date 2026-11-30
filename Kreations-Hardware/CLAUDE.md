# Kreations Hardware — project context

## Purpose
Build a premium, accessible B2B corporate website and immersive digital showroom for Kreations Hardware. The primary goals are brand presentation, verified product/category discovery, manufacturer and catalogue presentation, and generation of wholesale/product/quotation enquiries.

## Non-negotiable business constraint
**No e-commerce.** Do not add a cart, checkout, payment gateway, retail customer account, retail order management, purchase history, transaction/payment data or shopping API. This overrides any earlier prompt language. Product calls to action are Enquire About Product, Request a Quote, Contact for Wholesale Pricing, WhatsApp Enquiry (only when a verified number is configured), or Download Catalogue.

## Technology stack
- Next.js App Router 15, React 19, TypeScript.
- Custom CSS design system in `app/globals.css` (no remote font or CSS dependencies).
- Three.js for a lightweight, interactive illustrative hardware study, lazily mounted near the viewport and never presented as a real SKU or specification.
- GSAP + ScrollTrigger for the architectural scroll storytelling section.
- PostgreSQL via `pg` in production; JSON file persistence is intentionally limited to local development.
- Zod validation for public enquiry submissions.

## Architecture conventions
- Public routes live under `app/`; handlers under `app/api/`.
- Shared UI lives under `components/`; business types and storage/auth helpers live under `lib/`.
- `lib/seed.ts` and `data/catalog.json` contain only category-level information explicitly present in the brief. Do not add fabricated SKUs, brand names, specifications, prices, availability, claims, history, testimonials or legal/contact details.
- `db/migrations/0001_init.sql` is the production PostgreSQL schema. Apply it before enabling production writes.
- Content and business settings are managed at `/admin`; admin authentication is environment-based and uses a signed HttpOnly cookie.
- Public form data is validated server-side, persisted to PostgreSQL (production) or JSON files (local development), and can optionally trigger a Resend notification.
- Use same-origin relative URLs from browser code. Never call `localhost` from browser-facing code.

## Design conventions
- Three environments: cinematic charcoal/brass; architectural interior; warm ivory editorial.
- Tokens are in `:root` in `app/globals.css`. Keep spacing, typography, surfaces and focus styles consistent.
- Use the existing type scale (system sans + Georgia serif) and locally stored project visuals. Avoid network fonts and unlicensed stock.
- Use the text-only Kreations Hardware lockup as a temporary presentation mark; replace with the original business logo after it is supplied. Never fabricate manufacturer marks.
- Generated architectural images are illustrative environment art only, never evidence of a product, brand or specification.

## Motion standards
- Motion must have a communication or orientation purpose.
- Honor `prefers-reduced-motion`; keep touch and keyboard paths usable.
- Lazy-load heavy visual modules; keep the 3D study on-demand/on visible screen and render on demand rather than continuously.
- Use CSS/2.5D where genuine product models are not supplied; clearly label concept imagery.
- Avoid motion on forms, admin, or conversion-critical interactions that would slow task completion.

## Business constraints and missing inputs
The referenced PDF was not present in the workspace, and WordPress returned `invalid_site`. The original logo, printed address, contact details, actual social URLs, manufacturer list/logos, catalogue destinations, QR codes, product photos and specifications therefore remain unverified. Do not publish substitutes. The legal registered name is explicitly pending. See `docs/BRAND_REFERENCE.md`, `docs/ASSET_INVENTORY.md`, and `docs/RISK_REGISTER.md`.

## Important commands
- `npm run dev` — local development (`0.0.0.0:3000`).
- `npm run typecheck` — TypeScript.
- `npm run lint` — ESLint.
- `npm run build` — production build.

## Coding standards
- Strict TypeScript; prefer explicit business types and server validation.
- Keep database secrets server-side. Never ship admin secrets in `NEXT_PUBLIC_*` variables.
- Validate/sanitize input before persistence; validate external URLs as HTTPS.
- Do not remove or rename project files without understanding their role.
- Avoid duplicate animation libraries and unnecessary render loops.
- Keep routes responsive and navigable by keyboard. Every CTA must have a real action.
- Use `Link` for internal navigation and native `mailto:`/`tel:` only for verified data.

## Workflow
1. Review `docs/PROGRESS.md` and `docs/DECISIONS.md` before major changes.
2. Update documentation alongside behavior changes.
3. Run typecheck, lint and production build after meaningful edits.
4. Test public routes, enquiry validation, admin authorization, mobile layout, reduced motion, WebGL fallback and no-e-commerce invariants.
5. Do not claim production readiness until PostgreSQL, admin credentials, notification sender, verified content and Vercel target are configured and tested.
