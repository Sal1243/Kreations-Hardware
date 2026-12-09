# Business requirements

## Verified from the user brief
- Business name: Kreations Hardware.
- Category: architectural hardware, furniture fittings/accessories, door hardware, smart locks, glass fittings, kitchen accessories and related wholesale hardware.
- Positioning: professional wholesale supplier/showcase with a complete-document digital catalogue library.
- Tagline: “Create A Modern Look For Your Home.”
- Brand values: quality, precision, reliability, premium selection, architectural excellence and professional wholesale service.
- Primary conversions: preview/download complete brand PDFs, wholesale enquiry, quotation request and business contact.

## Public content guardrails
- Do not invent legal company name, address, phone, email, business hours, history, founding year, certifications, awards, partnerships, inventory, prices, delivery commitments, product specifications, testimonials or social URLs.
- Manufacturer names in the supplied catalogue list are informational only; do not imply partnership or endorsement.
- Publish only authorized original logos and catalogue assets. No original logo files were supplied, so current catalogue cards use brand names, not simulated manufacturer logos.
- Legal/contact channels remain explicit pending placeholders until verified.

## Catalogue list and verification
- User supplied 24 records in “Page 2” and “Page 3” order. `data/catalogues.json` contains those records; UI sorts alphabetically by brand as requested.
- 23 Drive file IDs were checked from an anonymous request. Drive preview routes returned HTTP 200; ranged `uc?export=download` requests returned HTTP 206 with `%PDF` file signatures.
- The Google Drive connector is still disconnected. No files were imported into the workspace or repo; the website references the user-supplied Drive IDs and streams downloads through the same-origin route.
- The Legs catalogue entry is shown as unavailable because the user supplied `LINK_PENDING_QR_RESCAN`; do not invent a URL.
- The Godrej Safes ID resolves to a document whose footer says `JULY-2026/V8`; show “Godrej Safes Price List 2026 (July)” and preserve the user-supplied 2025-April label in the data record.
- The Hafele ID resolves to `PRICELIST-June 2026`/version Jun-26; show “Hafele Price List June 2026” and preserve the originally supplied Feb-2026 label.
- OZONE Safe & Lock's document cover says MRP effective 1 Mar 2026; its type is `MRP List` even though the source title says “Price List March 2026.”
- WordPress connector previously returned `invalid_site`; it was not used as a catalogue source.

## B2B workflows
- Public enquiry captures name, optional company, email, phone, optional catalogue/hardware interest, quantity and message.
- Types: wholesale, quote and general contact; the optional legacy `product` field is free-text interest, not a public product listing.
- Store enquiries in Postgres in production; local JSON is preview-only. No admin inbox or status editor is provided.
- Configure Resend after credentials and a verified sending domain are available so staff can receive lead notifications; otherwise use an approved database access process.
- WhatsApp deep link is enabled only when an approved number is set.
- Social links are rendered only from verified HTTPS URLs.

## Acceptance constraints
- The footer contains the business identity and a visibly marked “Legal registered name to be confirmed” field until supplied.
- No product browsing menu/routes, admin interface, shopping cart/checkout/payment behavior or individual product/price cards.
- Each available complete catalogue PDF is listed separately by a customer-facing name with preview and download. Missing QR link has a clear pending state.
- A production download must never substitute HTML/error content for a PDF; the proxy checks status/content type and displays a friendly unavailable page.
- Enquiry submission must not fabricate a successful production save when persistent storage is unavailable.
