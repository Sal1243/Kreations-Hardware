# SEO strategy

## Implemented
- Per-route title and description metadata for public pages.
- Open Graph and Twitter summary-large-image metadata.
- Semantic heading structure, descriptive alt text and internal links.
- `app/sitemap.ts` lists core public routes only; it does not generate individual brand pages or product/category paths.
- `/brands` redirects to the original brand-artwork page within the supplied catalogue; individual `/brands/[slug]` paths return not found.
- `app/robots.ts` allows public pages and disallows `/api/`.
- Organization JSON-LD uses only the supplied business name/tagline and fields when verified values exist.
- No product schema, product pricing, fabricated availability or aggregate ratings are emitted.

## Before launch
Set `NEXT_PUBLIC_SITE_URL` to the approved canonical HTTPS domain in production. In preview/local environments, metadata, sitemap and robots derive a validated origin from Vercel deployment/request headers (localhost is only the final local fallback). Confirm legal entity and public contact/address values. Keep product, brand and catalogue descriptions limited to the user's supplied Markdown file and embedded images. Re-check structured data and Open Graph at the production URL.
