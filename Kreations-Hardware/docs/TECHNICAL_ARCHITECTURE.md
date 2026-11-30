# Technical architecture

## Layers
- **Presentation:** Next.js App Router, React server/client components, custom CSS. Public routes use shared global navigation/footer; admin routes are styled as a private dashboard.
- **Motion/visual:** CSS reveals and parallax, route transitions, dynamically imported GSAP ScrollTrigger, lazily mounted Three.js client component.
- **API:** same-origin Next route handlers. Zod validates public enquiries. Admin handlers verify HMAC-signed HttpOnly session cookies.
- **Persistence:** PostgreSQL via `pg` when `DATABASE_URL` is configured. Local development falls back to `data/catalog.json` and `data/enquiries.json`; Vercel/production refuses write operations without a database.
- **Notification:** optional Resend REST email after successful persistence.
- **Media:** local images under `public/images`; administrator-entered site paths/HTTPS URLs are supported. Production uploads/object storage remain a deployment decision.

## Routes
`/`, `/about`, `/products`, `/products/[slug]`, `/brands`, `/brands/[slug]`, `/catalogues`, `/wholesale`, `/contact`, `/admin/login`, `/admin`.

## API boundary
`POST /api/enquiries`, `GET /api/public-content`, `GET /api/health`, `POST /api/admin/login`, `POST /api/admin/logout`, `GET/POST /api/admin/content`, `GET/PATCH /api/admin/enquiries`. No cart, checkout, payment, retail-account or order endpoints.

## Configuration
See `.env.example`, `docs/DEPLOYMENT_GUIDE.md` and `docs/ADMIN_GUIDE.md`. Admin and database secrets are server-only. `NEXT_PUBLIC_*` is limited to public URL/WhatsApp number.

## External systems
The WordPress connector currently fails with `invalid_site`, so WordPress is not treated as a data source. The user supplied `Sal1243/Kreations-Hardware`; its remote `main` contains only an initial README commit. A matching Vercel project `kreations-hardware` is linked to that repository and branch, but Git-triggered deployments are disabled. The GitHub connector is unsupported in this session and no local write credentials are available, so the showroom has not been pushed/deployed. Production still requires PostgreSQL, admin secrets, approved canonical origin and verified content.
