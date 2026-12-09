# Catalogue library requirements

## Customer experience
- Library heading: **Explore Our Brand Catalogues**.
- Subtitle: “Discover the latest product collections, brochures and updated price lists from leading international hardware brands.”
- Every card represents one complete catalogue/brochure/price-list PDF, never an individual product.
- Display brand name or an approved logo, title, edition/year, document type and PDF badge.
- Preview opens the matching Drive PDF preview in a new tab; it must not navigate away from the library page.
- Download streams the corresponding Drive file via a same-origin allowlisted route and sets a human-readable filename derived from brand/title.
- Restricted/moved Drive files return a friendly unavailable page with links back to the library and contact. The card also explains that Google Drive permissions apply.
- Search by brand/title. Filter by brand, year and type. Display an alphabetical brand index and a clear/reset action.
- Types: `Price List`, `Product Catalogue`, `Brochure`, `MRP List`.
- Responsive grid, premium neutral/brass/charcoal styling, subtle hover motion and reduced-motion support.
- No fake product imagery or fabricated brand logos. Current cards use text-based brand names and abstract document motifs only.

## Supplied catalogue index
- Source directory: user-provided catalogue list and Google Drive IDs.
- 24 named records in `data/catalogues.json`: 23 with source IDs, one “Kreations Hardware Legs 2025–26” with `LINK_PENDING_QR_RESCAN` and no fabricated link.
- `Godrej Safes Price List 2025 (April)` points to a PDF whose last page/footer identifies `JULY-2026/V8`; display the source-verified edition “Godrej Safes Price List 2026 (July)” and retain the supplied label in `suppliedTitle`.
- `Hafele Price List Effective 1 Feb 2026` points to a PDF titled “PRICELIST-June 2026”/version Jun-26; display “Hafele Price List June 2026” and retain the supplied label in `suppliedTitle`.
- The OZONE Safe & Lock PDF says MRP effective 1 March 2026, so it is categorized as `MRP List` even though the supplied title calls it a Price List.
- Other categories are derived from the supplied title and visible Drive source filename where unambiguous; review if content/edition changes.
- No Drive PDF bytes are checked into the repository; the complete documents stay on Drive.

## Navigation and business constraints
- Main discovery routes: catalogue library and alphabetical brand directory/details; about, wholesale and contact remain.
- Remove product browsing pages/routes and product navigation; no individual product/price cards.
- No cart, checkout, online payments, retail accounts/orders, admin dashboard, CMS or enquiry inbox.
- Free-text form may accept a catalogue/brand/hardware enquiry.

## Link safety and test evidence
- Source file IDs are static, curated data; the download API never accepts arbitrary file IDs.
- Preview URLs use `https://drive.google.com/file/d/{id}/preview`.
- Download URLs use `https://drive.google.com/uc?export=download&id={id}` only on the server; the API streams and sets Content-Disposition.
- All 23 supplied preview URLs and ranged downloads were checked anonymously during integration: preview HTTP 200; download HTTP 206 with a `%PDF` signature. Re-test at deployment because Drive permissions can change.
- The pending entry has no preview or download URL until the actual QR rescan link is supplied.
