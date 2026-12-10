# API specification

All browser calls use same-origin paths. The public product, brand and catalogue knowledge boundary is the single supplied Markdown catalogue and its embedded page images; no older catalogue records are returned by the API.

## Public
### `GET /api/health`
Returns the service name, whether persistent storage is configured, and `ecommerce:false`. Current production reports `persistenceConfigured:false`. No secrets are exposed.

### `GET /api/public-content`
Returns an empty structured `brands` list and one `catalogues` search result for the active file, `KH Wholesale All Brands Catalogue`. The description is static metadata from the supplied file. This endpoint does not OCR/image-index the pages and does not decode or return QR destinations.

### Catalogue download
There is no PDF download proxy or `/api/catalogues/[id]/download` route. The catalogue page links directly to the exact static Markdown file at `/catalogues/KH_WHOLESALE_ALL_BRANDS_catalogue.md`. It is `.md`, not PDF. Four original page images are shown from local static preview copies; QR codes remain embedded in the supplied artwork.

### `POST /api/enquiries`
Accepts JSON: `{type,name,company?,email,phone,product?,quantity?,message,source?,website?}`. `type` is `product|wholesale|quote|contact`; optional `product` is free-text enquiry context, not a public product listing. Server-side Zod checks lengths/formats. Honeypot and process-local rate limit are applied. Successful local/dev or configured DB write returns `201` with enquiry ID. Production without `DATABASE_URL` returns `503`; never fakes persistence. Optional Resend notification runs after save.

## Rate limiting / request safety
Public enquiry limits are process-local. Before multi-instance production, add a shared rate-limit store/WAF and origin checking. Do not treat in-memory limits as a durable production abuse-control service.

## Lead visibility
No admin dashboard or API to list enquiries is provided. Configure a verified Resend sender and recipient (`RESEND_API_KEY`, `ENQUIRY_NOTIFICATION_EMAIL`, `ENQUIRY_FROM_EMAIL`) to receive submission notifications, or access stored enquiries through the managed database using an approved operational process. Do not accept production submissions until this path is configured and tested.

## No-product-browsing / no-commerce invariants
There are no product/category browsing routes or public product-listing endpoints. No shopping, checkout, payment, order or retail-account API is exposed.
