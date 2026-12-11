# API specification

The active catalogue is a static image-based PDF; no OCR/text search API is active.

## Public routes
- `GET /api/health`: service status, persistence configuration and `ecommerce:false`.
- `GET /api/public-content`: `brands:[]`, one PDF metadata entry and `searchAvailable:false`.
- `GET /catalogues/KH_WHOLESALE_CATALOG.pdf`: static actual PDF. `/catalogues` embeds the viewer and provides download/open links.
- `POST /api/enquiries`: accepts `{type,name,company?,email,phone,product?,quantity?,message,source?,website?}`. Server-side validation, honeypot and process-local rate limiting apply. Production without `DATABASE_URL` returns `503`; optional Resend notification runs only if configured.

## Source boundary
No endpoint searches or OCRs the PDF, decodes QR codes or exposes the retired TXT/index. No separate QR destinations are generated.

## No-commerce invariants
No shopping, checkout, payment, order, retail-account or transaction endpoints. No admin/content-management API exists.
