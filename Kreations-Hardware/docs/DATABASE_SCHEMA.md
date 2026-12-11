# Database schema

`db/migrations/0001_init.sql` remains unchanged; the catalogue replacement did not drop tables or alter database configuration.

## Current public content boundary
- The public catalogue is a static four-page PDF at `public/catalogues/KH_WHOLESALE_CATALOG.pdf`, generated from `uploads/KH_WHOLESALE_CATALOG.md`.
- Structured category/brand/product/catalogue arrays are empty; repository reads do not expose legacy content rows.
- The previous TXT/index catalogue is inactive and removed from public search paths.
- General `site_settings` may supply contact details. Public email is `Kreationshardwaresupport@gmail.com`; business phone/address and the legal registered-name heading are not rendered.
- No database rows were inspected or deleted; production persistence is not configured.

## Enquiry persistence
Production enquiry writes require `DATABASE_URL`; local development may use JSON. Production without PostgreSQL fails closed. No admin inbox or content-management API exists.
