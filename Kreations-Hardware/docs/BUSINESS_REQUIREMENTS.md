# Business requirements

## Verified from the user brief
- Business name: Kreations Hardware.
- Category: architectural hardware, furniture fittings/accessories, door hardware, smart locks, glass fittings and related hardware.
- Positioning: professional wholesale supplier/showcase for products from multiple manufacturers.
- Tagline: “Create A Modern Look For Your Home.”
- Brand values: quality, precision, reliability, premium selection, architectural excellence and professional wholesale service.
- Primary conversions: wholesale enquiry, product enquiry, quotation request, verified catalogue access and business contact.

## Public content guardrails
- Do not invent legal company name, address, phone, email, business hours, history, founding year, certifications, awards, partnerships, inventory, pricing, delivery commitments, specifications, testimonials or social URLs.
- Manufacturer directory must not imply partnership unless verified.
- Publish only authorized original logo/product/brand assets.
- Current legal name and all contact channels are explicit editable placeholders until confirmed.

## Missing/blocked discovery inputs
1. Four-page business PDF: not present; unable to extract logo, contact data, brand marks, QR destinations or catalogue links.
2. WordPress content: connector returned `invalid_site`; no pages/media could be read.
3. Vercel: after the user supplied the repository, a matching `kreations-hardware` project linked to `Sal1243/Kreations-Hardware` on `main` was found. Keep unrelated projects out of scope; this project still needs database/secrets configuration and a showroom commit.
4. Public contact channels and registered legal name: not supplied.

## B2B workflows
- Public enquiry captures name, optional company, email, phone, product/category, optional quantity and message.
- Types: product, wholesale, quote and general contact.
- Store enquiries in Postgres in production; local JSON is preview-only. Admin can update statuses: new, in progress, responded, closed.
- Optional email notifications use Resend after credentials and a verified sending domain are configured.
- WhatsApp deep link is enabled only when an approved number is set.
- Social links are rendered only from verified HTTPS URLs.

## Acceptance constraints
- The footer contains the business identity and a visibly marked “Legal registered name to be confirmed” field until supplied.
- All shopping/cart/checkout/payment behavior remains absent.
- Enquiry submission must not fabricate a successful production save when persistent storage is unavailable.
