# Product requirements

## Catalogue experience
- Present one active four-page wholesale catalogue PDF at `/catalogues`.
- Source: user upload `uploads/KH_WHOLESALE_CATALOG.md`, which contains four embedded page images. Public output: `public/catalogues/KH_WHOLESALE_CATALOG.pdf`.
- Provide an embedded PDF viewer, a download link and an open-in-new-tab link. Preserve all four pages and their existing QR artwork.
- Do not extract QR destinations, OCR the images, invent missing details or reintroduce the retired TXT catalogue/index.
- The PDF is image-based, so product/brand text search is not available in this version. The header catalogue icon opens the PDF; `/brands` redirects to the PDF viewer.

## Contact details
- Display `Kreationshardwaresupport@gmail.com` as a mailto link on About Us, Contact and the footer.
- Do not display a business phone number, business address or legal registered-name heading.
- Leave the enquiry form's visitor phone field unchanged; it collects the sender's number.

## Scope
- B2B enquiries only. No e-commerce, product listing pages, admin dashboard or content-management API.
- Keep the official logo and existing social links unchanged. WhatsApp is not configured.
