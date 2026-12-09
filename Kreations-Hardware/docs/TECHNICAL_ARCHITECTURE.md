# Technical architecture

## Layers
- **Presentation:** Next.js App Router, React server/client components, custom CSS. Public routes use shared global navigation/footer.
- **Motion/visual:** CSS reveals and parallax, route transitions, dynamically imported GSAP ScrollTrigger, lazily mounted Three.js illustrative material study.
- **Public API:** same-origin Next route handlers. Zod validates public enquiries. There is no admin API, content editor or enquiry inbox route.
- **Persistence:** PostgreSQL via `pg` when `DATABASE_URL` is configured. Local development falls back to `data/catalog.json` and `data/enquiries.json`; Vercel/production refuses enquiry writes without a database.
- **Notification:** optional Resend REST email after successful persistence. With no admin inbox, configure a verified sender and recipient for staff to receive enquiries.
- **Catalogue index:** `data/catalogues.json` contains one typed record per complete PDF supplied by the user. It currently holds 24 entries: 23 with supplied Drive IDs and one pending QR rescan. PDF binaries remain in Google Drive rather than the repo.

## Public routes
`/`, `/about`, `/brands`, `/brands/[slug]`, `/catalogues`, `/wholesale`, `/contact`. There are no product browsing pages, product/category detail routes or product links in the navigation.

## API boundary
`POST /api/enquiries`, `GET /api/public-content`, `GET /api/health`, and `GET /api/catalogues/[id]/download`. Public content exposes the catalogue brands and the separate full-PDF catalogue entries only. Download requests resolve IDs only from the local allowlisted JSON index, stream from Google Drive, and set a safe human-readable `.pdf` filename. An unavailable/restricted Drive file yields a helpful page with a link back to catalogues and contact. No `/admin` pages or `/api/admin/*` routes exist. No cart, checkout, payment, retail-account or order endpoints exist.

## Catalogue experience
- `data/catalogues.json` stores brand, human-readable title, edition, year values, document type (`Price List`, `Product Catalogue`, `Brochure` or `MRP List`), Drive file ID and status.
- `lib/catalogue-library.ts` derives preview/share/download URLs and safe filenames from that curated data; UI code does not construct arbitrary IDs.
- `components/CatalogueBrowser.tsx` provides title/brand search, alphabetical brand browsing, brand/year/type filters and reset states. `components/CatalogueCard.tsx` is shared by the library and individual brand pages.
- Preview opens the corresponding Drive `/preview` link in a new tab, preserving the library page. Download uses the same-origin streaming route so `Content-Disposition` can use a human-readable file name and users do not receive a Drive HTML error page as if it were a PDF.
- One catalogue is pending because the supplied list explicitly marked its QR link `LINK_PENDING_QR_RESCAN`. No replacement link was invented.
- Two supplied listing labels were changed to the accessible PDF editions: Godrej Safes July 2026 and Hafele June 2026. The original supplied labels are stored in `suppliedTitle` for traceability.
- The 23 preview and download endpoints were tested anonymously: preview returned HTTP 200; ranged download returned HTTP 206 and a `%PDF` header. Google sharing settings may still change, so the UI handles errors at request time.
- The user-supplied Kreations Hardware logo is stored at `public/images/kreations-hardware-logo.png` and rendered by `components/BrandMark.tsx`. No manufacturer logos were supplied, so manufacturer/brand listings still render names typographically rather than using invented marks.

## Configuration
See `.env.example` and `docs/DEPLOYMENT_GUIDE.md`. Database and email-provider secrets are server-only. `NEXT_PUBLIC_*` is limited to public URL/WhatsApp configuration.

## External systems and deployment status
The WordPress connector previously returned `invalid_site`. Google Drive's app connector is not connected, but the user supplied direct share IDs which passed anonymous URL/PDF-signature checks. The no-admin/no-product-browsing source patch and new catalogue library are prepared locally and build-tested; GitHub write access is unavailable in this session, so the live Vercel site will not reflect them until an approved source workflow deploys it. Production still requires PostgreSQL, a lead notification/access path, privacy approval and browser QA.
