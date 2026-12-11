# Business requirements

## Active catalogue source and content boundary
- Use only the user's supplied `/home/user/uploads/KH_WHOLESALE_ALL_BRANDS_catalogue.md` as the product, brand and catalogue source. The Markdown file supersedes the earlier expectation of a single PDF.
- Preserve the uploaded source byte-for-byte, including four embedded full-page images, company/brand artwork, product information and QR codes. Do not merge prior catalogues, decode/extract QR codes, OCR image-only text or infer any missing product/brand details.
- The exact public copy is `public/catalogues/KH_WHOLESALE_ALL_BRANDS_catalogue.md`; byte-identical image extractions for display are in `public/images/kh-wholesale-catalogue-page-01.png` through `-04.png`.
- The original download is Markdown (.md), not PDF. `/catalogues` displays the four complete original page images. `/brands` links to page 4's original brand artwork; no separate brand list is maintained.
- All product, brand and catalogue responses must be grounded only in the supplied file/images. No prior Drive-based records or external catalogue files may be referenced.

## Retired catalogue records and unverified external systems
- `data/catalogues.json` is empty; previous catalogue/price-list/brochure records, the old PDF browser/card UI and the Drive download proxy are removed from the active site.
- Prior Google Drive originals were not deleted remotely because no Drive connector is available. Do not say those external files were erased.
- WordPress library calls returned `invalid_site`; the media library and any separate knowledge base remain uninspected and unchanged.
- Production health reports `persistenceConfigured:false`; no database catalogue store was available for review. Do not claim database content was cleared.

## Business context and safe content
- Business name: Kreations Hardware. Tagline: “Create A Modern Look For Your Home.”
- The supplied catalogue cover states the 2025–2026 all-brand wholesale price-list collection is for wholesale. Do not invent legal company identity, address, phone, email, hours, prices, product specs, availability, delivery promises, partnerships, inventory, history, reviews or certifications.
- The user-supplied company logo is authoritative. Do not recreate or replace it. Keep the supplied Instagram/Facebook links unchanged. WhatsApp remains unconfigured pending a verified number.
- Generated architectural/material visuals are illustrative and not product evidence.

## B2B workflow and constraints
- Public enquiries accept name, optional company, email, phone, optional free-text interest, quantity and message. No product listings are provided by the form.
- No e-commerce, product browsing routes, admin dashboard, CMS or enquiry inbox.
- Production enquiry writes fail closed without PostgreSQL. Email notifications are not configured; do not imply a production enquiry was saved unless verified.
- Do not make unrelated configuration/site-feature changes as part of catalogue replacement.
