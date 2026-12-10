# Technical architecture

## Layers
- **Presentation:** Next.js App Router, React server/client components, custom CSS. Shared navigation and footer remain.
- **Motion/visual:** CSS reveals and parallax, route transitions, dynamically imported GSAP ScrollTrigger, lazily mounted Three.js illustrative material study.
- **Public API:** same-origin Next route handlers. Zod validates enquiries. There is no admin API, content editor or enquiry-inbox route.
- **Persistence:** PostgreSQL via `pg` when `DATABASE_URL` is configured. Local development falls back to JSON files; production refuses enquiry writes without a database. Current production health reports `persistenceConfigured:false`.
- **Notification:** optional Resend REST email after successful persistence. With no admin inbox, configure an approved sender and recipient or an approved database access path before production lead collection.
- **Catalogue source:** the exact supplied Markdown file at `public/catalogues/KH_WHOLESALE_ALL_BRANDS_catalogue.md`; the static metadata constant is in `lib/catalogue-library.ts`. `data/catalogues.json` is `[]` and is not an active catalogue index.

## Public routes
`/`, `/about`, `/brands`, `/brands/[slug]`, `/catalogues`, `/wholesale`, `/contact`. `/brands` redirects to `/catalogues#brand-logos`; individual brand slugs return not found. There are no product browsing pages or product/category detail routes.

## API boundary
- `POST /api/enquiries`, `GET /api/public-content`, and `GET /api/health` are active.
- `GET /api/public-content` returns one active catalogue title/summary and an empty structured brand list. It does not query or expose old catalogue/brand records, OCR images or decode QRs.
- The old `/api/catalogues/[id]/download` Google Drive PDF proxy has been removed. The source Markdown is served as a static file; it is not a PDF.
- No `/admin` pages or `/api/admin/*` routes exist. No cart, checkout, payment, retail-account or order endpoints exist.

## Catalogue rendering
- `/catalogues` renders all four full-page images extracted byte-for-byte from the user's Markdown file. The page images remain linked to their original embedded artwork; QR codes were not decoded or made into separate links.
- Download path is `/catalogues/KH_WHOLESALE_ALL_BRANDS_catalogue.md`; `masterCatalogue` metadata is a small title/summary/path constant, not a copy of product or brand details.
- `/brands` scrolls to page 4's supplied brand-logo artwork. No separate brand-name entries were inferred or transcribed.
- No individual brand catalogue cards, PDF preview/download links, Google Drive IDs, or stale pending QR entries remain in active app code/data.

## External systems and deployment status
- WordPress list/search calls returned `invalid_site`; its media library and any separate knowledge base were not inspected or changed.
- No Google Drive connector is connected. Former Drive-hosted PDFs have no active website references, but the remote originals were not deleted.
- No production PostgreSQL connection is configured; do not claim a database catalogue store was cleared.
- Local code is build-tested, but production is still on deployment `dpl_Be6ydzgyZCR9zyRxH6pubr2iqP6s` (commit `ca50bc86750f2d9f83837b89012d7a613a17b798`). Workspace has no Git metadata/remote, GitHub write access is unavailable and Vercel Git-triggered deployments are disabled. See `docs/DEPLOYMENT_GUIDE.md`.
