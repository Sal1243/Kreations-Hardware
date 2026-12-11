# Technical architecture

## Layers
- Presentation: Next.js App Router, React server/client components, custom CSS.
- Motion/visuals: CSS motion, GSAP/ScrollTrigger and an illustrative Three.js material study.
- Public API: same-origin Next route handlers; Zod validates enquiries. No admin API/inbox.
- Persistence: PostgreSQL via `pg` if configured; local development may use JSON. Production refuses writes without a database.
- Catalogue: static `public/catalogues/KH_WHOLESALE_CATALOG.pdf`, four pages, generated from `uploads/KH_WHOLESALE_CATALOG.md`.

## Routes and catalogue
`/`, `/about`, `/brands`, `/brands/[slug]`, `/catalogues`, `/wholesale`, `/contact`. `/brands` redirects to `/catalogues#catalogue-pdf`; individual brand slugs are not found. `/catalogues` embeds and links the PDF. The PDF is image-based; no search index or OCR is active. QR codes stay in page artwork and are not decoded.

`GET /api/public-content` returns static PDF metadata and `searchAvailable:false`; it never reads retired TXT/index data. The previous TXT catalogue and `data/catalogue-search-index.json` are removed from active/public paths.

## Contact details
`Kreationshardwaresupport@gmail.com` appears on About Us, Contact and footer. Business phone/address and legal registered-name heading are not rendered or included in organization metadata. The visitor phone field remains on enquiry forms.

## External systems and deployment
WordPress returned `invalid_site`; Drive and production PostgreSQL are not connected. Vercel reports production deployment `dpl_Egg2MYnRTn4xLvVoR499HFmoDse1` from commit `d3d54c7bf6bd41f58e4b09e2fb26d45e4a72cb78`; a live catalogue-page fetch still showed the Markdown file and page images, not the local PDF/contact changes. Vercel Git deployments are disabled and the workspace has no GitHub write path.
