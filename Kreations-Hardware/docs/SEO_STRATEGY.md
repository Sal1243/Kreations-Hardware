# SEO strategy

## Implemented
- Per-route title and description metadata for public pages.
- Open Graph and Twitter summary-large-image metadata.
- Semantic heading structure, descriptive alt text and internal links.
- `app/sitemap.ts` includes core public routes and verified manufacturer detail pages; no product/category routes are listed.
- `app/robots.ts` allows public pages and disallows `/api/`.
- Organization JSON-LD includes only supplied business name/tagline and fields when verified values exist.
- No product schema/pricing is emitted; no fabricated aggregate ratings or availability.

## Before launch
Set `NEXT_PUBLIC_SITE_URL` to the approved canonical HTTPS domain in production. In preview/local environments, metadata, sitemap and robots derive a validated origin from Vercel deployment/request headers (localhost is only the final local fallback). Confirm legal entity, exact public contact/address, manufacturer permissions and catalogue PDF titles/URLs. Add redirects/canonical strategy if an existing domain is supplied. Re-check structured data and Open Graph at the production URL.
