# Architecture and content decisions

| Date | Decision | Rationale |
|---|---|---|
| 2026-11-29 | B2B site only; no e-commerce | No cart, checkout, payment, shopping accounts or transaction data. |
| 2026-11-29 | No admin dashboard/content-management API | User chose removal of admin functionality. |
| 2026-11-29 | Public support email is `Kreationshardwaresupport@gmail.com` | User supplied this address for About Us, Contact and footer. |
| 2026-11-29 | Hide business phone, business address and legal registered-name heading | User requested email-only business contact presentation; visitor phone field remains separate. |
| 2026-11-29 | Replace previous TXT catalogue with a real four-page PDF | User selected converting the four embedded page images in `KH_WHOLESALE_CATALOG.md` to an actual PDF and using it as the sole active catalogue. |
| 2026-11-29 | Do not OCR or decode the QR artwork | PDF page images are preserved as supplied; no separate QR links or inferred text. |
| 2026-11-29 | Keep remote cleanup claims limited to accessible stores | WordPress returned `invalid_site`; Drive and production DB are not connected. |
| 2026-11-29 | Preserve the company logo and existing social links | User instructed not to recreate the logo or alter unrelated social links; WhatsApp needs an approved number. |
