# Database schema

Apply `db/migrations/0001_init.sql` to PostgreSQL 14+.

## Tables
- `categories`: verified portfolio categories, unique slug, display order and publication status.
- `brands`: manufacturer records; unique slug, optional approved logo and HTTPS website.
- `products`: verified product records related to a category and optionally a brand; gallery/specification JSONB; no price/stock fields.
- `catalogues`: PDF resources related to brand/category, revision, optional verified QR destination URL and publication status.
- `enquiries`: contact/product/wholesale/quote leads; company/product/quantity are optional; status constrained to new/in-progress/responded/closed.
- `site_settings`: JSONB business profile including legal identity, verified contact/social details and editable tagline/page introductions.

## Relationships and indexes
`products.category_id` -> categories (RESTRICT), `products.brand_id` -> brands (SET NULL), `catalogues.brand_id` -> brands (SET NULL), `catalogues.category_id` -> categories (SET NULL). Indexes support product/category/brand publication filters, catalogue brand filters and enquiry recency/status queries.

## Public exposure and explicitly absent records
The legacy categories/products tables are not exposed through public browsing pages, navigation, sitemap or the public-content API. Product/category page routes and listing components have been removed; catalogues and manufacturer information are the only public discovery surfaces. No users/customer-shopping table, cart, order, order-item, payment, transaction, checkout, purchase-history or retail-price tables exist.

## Development persistence
For local development without `DATABASE_URL`, content and enquiries use JSON files. This adapter is deliberately disabled on Vercel and in production because serverless filesystem writes are not durable. Migration/database configuration is mandatory before accepting production leads.
