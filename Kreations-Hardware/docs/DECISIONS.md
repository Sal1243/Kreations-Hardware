# Architecture and design decisions

| Date | Decision | Rationale |
|---|---|---|
| 2026-11-29 | B2B corporate showroom only; no e-commerce | Explicit critical scope override. Removes cart, checkout, online payments, shopping accounts, orders and payment workflows. |
| 2026-11-29 | Use Next.js App Router + TypeScript | Supports SEO-friendly routes, API handlers, server rendering and Vercel. |
| 2026-11-29 | Use PostgreSQL in production and JSON file fallback only in local development | Durable lead persistence is required; serverless filesystem is not durable. Do not silently accept production leads without persistent storage. |
| 2026-11-29 | Use verified scope categories only; no fabricated SKUs/brands/catalogues | Source business PDF/Drive and WordPress content were not available to the workspace at that time. |
| 2026-11-29 | Use generated editorial environment art, clearly labelled illustrative | No authentic product/architecture assets were available. Generated art is not evidence of a Kreations product. |
| 2026-11-29 | Use an illustrative Three.js material study instead of claimed product visualization | No genuine model or specifications were supplied; explicitly label the study not a SKU. |
| 2026-11-29 | WordPress is not used as CMS until site is accessible | Connector returned `invalid_site`; no content could be read or safely modified. |
| 2026-11-29 | Use only the user-supplied matching `kreations-hardware` Vercel project for deployment | The user supplied the exact GitHub repo; Vercel project is linked to that repo/main. Current commit `4330c3c` was manually deployed to the requested alias. Production persistence/configuration and launch approval remain separate blockers. |
| 2026-11-29 | Remove admin pages, APIs and login from the source | User selected “Remove it entirely.” No admin routes, content-management endpoints, credentials or dashboard should remain. The live deployment must be updated after the source patch is published. |
| 2026-11-29 | Remove product browsing menus/routes and make the named PDF library the discovery surface | User selected full product-browsing removal. Keep catalogues/manufacturers/about/wholesale/contact; no product/category detail pages or product menu. |
| 2026-11-29 | Publish one separate record per source PDF from the user-provided Drive directory | User wants each complete document named, previewed and downloaded individually. The user supplied 24 records/IDs; 23 IDs passed anonymous PDF-signature checks and one Legs link is explicitly pending. Keep files in Drive, use a same-origin download proxy with human-readable filenames, and never invent the pending ID. Correct the Godrej Safes/Hafele editions to their PDF covers while retaining the original supplied labels in the data. |
