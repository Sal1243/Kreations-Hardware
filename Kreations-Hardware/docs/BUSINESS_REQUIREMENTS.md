# Business requirements

## Catalogue boundary
- Use only the latest upload `uploads/KH_WHOLESALE_CATALOG.md` and the derived public four-page PDF `public/catalogues/KH_WHOLESALE_CATALOG.pdf`.
- The PDF was generated from four embedded page images. It is not OCR/text searchable; do not invent unclear text, decode QR codes, or create separate QR links.
- The prior TXT/index catalogue is retired. Do not merge it with the new PDF or use it as a source for answers.

## Business identity/contact
- Public business name: Kreations Hardware. Tagline: “Create A Modern Look For Your Home.”
- Public email: `Kreationshardwaresupport@gmail.com`, shown on About Us, Contact and footer.
- Do not display business phone, business address or legal registered-name heading. The enquiry form's visitor phone field remains.
- Preserve the logo and existing Instagram/Facebook links. WhatsApp remains unconfigured without an approved number.
- Do not invent company legal identity, pricing, specifications, stock, delivery promises, partnerships, testimonials or certifications.

## B2B workflow
Public enquiries accept name, optional company, email, visitor phone, optional free-text interest, quantity and message. No commerce, product browsing, admin dashboard, CMS or enquiry inbox. Production writes fail closed without PostgreSQL.

## External-system status
WordPress list/search returned `invalid_site`; its media library and any separate knowledge base were not inspected. Google Drive and production persistence are not connected; do not claim remote deletion.
