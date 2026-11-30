# Admin guide

## Sign in
Open `/admin/login`. The project contains no default password. Set `ADMIN_PASSWORD`; production must also set `ADMIN_SECRET`. The server issues an 8-hour signed, HttpOnly, SameSite=Strict session cookie. Never place these secrets in a `NEXT_PUBLIC_*` variable or commit a `.env.local` file.

## Dashboard sections
- **Overview:** new enquiry count, published content totals and latest business leads.
- **Products:** create/edit product listings with category, manufacturer, summary, description, image path/HTTPS URL, gallery image URLs, and verified specification pairs. Records are drafts by default; only mark published after confirming source material and image rights.
- **Categories:** maintain the portfolio taxonomy and image path. Seed categories are based only on the supplied project brief.
- **Manufacturers:** enter the exact verified manufacturer name, approved official URL/logo and factual description. A listing must not imply partnership unless separately approved.
- **Catalogues:** enter a verified PDF path/HTTPS URL, manufacturer/category, revision and optional approved cover. An optional QR destination is accepted only as HTTPS; a QR code is generated for the validated public resource after publication.
- **Enquiries:** view contact/product/wholesale/quotation leads. Use status New, In progress, Responded or Closed. Contact information is actionable via `mailto:`/`tel:`.
- **Business settings:** edit verified legal name, public contact details, WhatsApp number, social URLs, tagline, homepage introduction and About introduction. Social destinations must be HTTPS. WhatsApp uses digits with country code only.

## Enquiry workflow
Public forms capture name, optional company, email, phone, optional product/category interest (can list multiple), optional quantity and message. Wholesale visitors choose between a general wholesale enquiry and a quotation request. In production, submissions are saved to PostgreSQL and can optionally notify the configured business email via Resend.

## Important content rules
- No retail prices, stock/availability, shipping/delivery promises or checkout.
- No fabricated product details, specifications, partnerships, legal information, contact data or social accounts.
- Use licensed images and approved manufacturer assets. Keep unpublished records in draft until verified.
- Store actual media in approved object storage or `public/` during development; this admin currently manages approved paths/URLs, not binary uploads.

## Storage
Local preview stores data in `data/catalog.json` and `data/enquiries.json`. This is not durable serverless storage. Production requires PostgreSQL and the migration in `db/migrations/0001_init.sql`.
