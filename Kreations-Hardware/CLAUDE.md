# Kreations Hardware — project context

## Current catalogue source boundary
- The only active catalogue is the user's latest upload `uploads/KH_WHOLESALE_CATALOG.md` (6,299,342 bytes; SHA-256 `2fe1e675a97b3b4293acd22249bff9a868b63c041f6500e2bfcaf0bedc0a5c62`), a Markdown wrapper containing four page images.
- `public/catalogues/KH_WHOLESALE_CATALOG.pdf` is the actual four-page PDF generated from those four embedded PNGs (2,066,027 bytes; SHA-256 `751bd48fd1d116047e045077b73e22666878680fb579b213e6074219654a6720`). The new PDF replaces the previous TXT catalogue as the sole active public source.
- Keep the uploaded Markdown unchanged. Do not restore or use the retired TXT/index or any earlier catalogue as product/brand knowledge.
- The PDF is image-based and not text-searchable; no OCR was run. Do not guess missing text, decode QR codes, or make separate QR links. The QR patterns remain in their source page images.
- Product/brand/catalogue answers must be grounded in the current PDF pages. If the relevant page cannot be read reliably, say so and ask for clarification.

## Business and feature constraints
- Public support email: `Kreationshardwaresupport@gmail.com`. Show it on the About Us page, Contact page and footer.
- Do not display the business phone, business address, or a legal registered-name heading. The enquiry form's visitor phone field is separate and remains unchanged.
- Preserve existing Instagram/Facebook links. WhatsApp remains unconfigured until the user supplies an approved number.
- Do not recreate or replace the user's company logo. No e-commerce, admin dashboard or content-management endpoints.

## Technology
- Next.js App Router 15, React 19, TypeScript, custom CSS in `app/globals.css`.
- `/catalogues` embeds the static PDF and provides download/open links; the header catalogue icon links directly to it.
- `/brands` redirects to `/catalogues#catalogue-pdf`; there is no brand text-search index for the image-based PDF.
- PostgreSQL is not configured in production (`persistenceConfigured:false`). Enquiry submissions fail closed without a database.

## Commands
- `npm ci`
- `npm run dev`
- `npm run typecheck`
- `npm run lint`
- `npm run build`

## External systems and deployment
- WordPress list/search returned `invalid_site`; its library and any separate knowledge base were not inspected or changed.
- Google Drive is not connected; remote files could not be deleted or verified.
- Current Vercel production deployment is `dpl_Egg2MYnRTn4xLvVoR499HFmoDse1` from main commit `d3d54c7bf6bd41f58e4b09e2fb26d45e4a72cb78`. A live `/catalogues` fetch still showed the earlier Markdown-file implementation; local PDF/contact edits are not live.
- Vercel Git deployments are disabled. The workspace has no Git metadata/remote or GitHub write path. Do not claim production updates until a new deployment is verified.
