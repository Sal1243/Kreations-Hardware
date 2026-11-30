# Architecture and design decisions

| Date | Decision | Rationale |
|---|---|---|
| 2026-11-29 | B2B corporate showroom only; no e-commerce | Explicit critical scope override. Removes cart, checkout, online payments, shopping accounts, orders and payment workflows. |
| 2026-11-29 | Use Next.js App Router + TypeScript | Supports SEO-friendly routes, API handlers, server rendering and Vercel. |
| 2026-11-29 | Use PostgreSQL in production and JSON file fallback only in local development | Durable lead/content persistence is required; serverless filesystem is not durable. Do not silently accept production leads without persistent storage. |
| 2026-11-29 | Use verified scope categories only; no seeded SKUs/brands/catalogues | Business PDF and WordPress source were unavailable. Prevent fabricated claims and dead links. |
| 2026-11-29 | Use generated editorial environment art, clearly labelled illustrative | No authentic product/architecture assets were available. Generated art is not evidence of a Kreations product. |
| 2026-11-29 | Use an illustrative Three.js material study instead of claimed product visualization | No genuine model or specifications were supplied; explicitly label the study not a SKU. |
| 2026-11-29 | WordPress is not used as CMS until site is accessible | Connector returned `invalid_site`; no content could be read or safely modified. |
| 2026-11-29 | Use only the user-supplied matching `kreations-hardware` Vercel project for deployment | The user supplied the exact GitHub repo; Vercel lookup found a project linked to that repo/main. Do not use unrelated projects. Deployment remains blocked until the site commit is pushed and production persistence/configuration is ready. |
