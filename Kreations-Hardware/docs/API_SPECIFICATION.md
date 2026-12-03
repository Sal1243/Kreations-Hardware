# API specification

All browser calls use same-origin paths. JSON responses include a descriptive error on failure. This project intentionally exposes no admin, content-management, product-listing or enquiry-inbox API.

## Public
### `GET /api/health`
Returns the service name, whether persistent storage is configured, and `ecommerce:false`. No secrets or admin configuration are exposed.

### `GET /api/public-content`
Returns the 18 alphabetically sorted catalogue-brand records plus the 24 separately named catalogue records used by the global search. The catalogue records contain title and a brand/edition/type summary; Drive file IDs are not exposed by this endpoint.

### `GET /api/catalogues/[id]/download`
Streams the Google Drive PDF for a catalogue ID found in `data/catalogues.json`. The ID is resolved from a fixed allowlist; arbitrary file IDs/URLs are not accepted. Success returns `application/pdf`, a human-readable safe `Content-Disposition` filename, `X-Content-Type-Options:nosniff`, and private/no-store caching. Range requests are forwarded to Drive when supplied. Unknown/pending IDs return a branded 404 page; Drive permission/network/content-type failures return a branded 503 help page with links back to catalogues and contact. There is no download endpoint for the pending QR record.

### `POST /api/enquiries`
Accepts JSON: `{type,name,company?,email,phone,product?,quantity?,message,source?,website?}`. `type` is `product|wholesale|quote|contact`; the optional legacy `product` field is used only as free-text catalogue/hardware interest, not to browse a product list. Server-side Zod checks lengths/formats. Honeypot and process-local rate limit are applied. Successful local/dev or configured DB write returns `201` with enquiry ID. Production without `DATABASE_URL` returns `503`; never fakes persistence. Optional Resend notification runs after save.

## Rate limiting / request safety
Public enquiry limits are process-local. Before multi-instance production, add a shared rate-limit store/WAF and origin checking. Do not treat in-memory limits as a durable production abuse-control service.

## Lead visibility
No admin dashboard or API to list enquiries is provided. Configure a verified Resend sender and recipient (`RESEND_API_KEY`, `ENQUIRY_NOTIFICATION_EMAIL`, `ENQUIRY_FROM_EMAIL`) to receive submission notifications, or access stored enquiries through the managed database using an approved operational process. Do not accept production submissions until this path is configured and tested.

## No-product-browsing / no-commerce invariants
There are no product/category browsing routes or public product-listing endpoints. No shopping, checkout, payment, order or retail-account API is exposed.
