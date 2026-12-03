# Implementation roadmap

| Phase | Scope | Status |
|---|---|---|
| 1. Discovery | Repository, PDF/Drive, WordPress, Vercel, business inputs | Current `main` is commit `4330c3c` and Vercel alias exists. User supplied 24 Drive catalogue records; 23 links returned PDF responses, one Legs QR link is pending. Google Drive app connector is disconnected; WordPress previously returned `invalid_site`. |
| 2. Context engineering | Persistent context and decisions | Core context and handover docs are maintained; keep progress and decisions current. |
| 3. Creative design | Design system, environments, motion and 3D | Implemented with illustrative local art, provenance labels, cinematic hero, editorial sections, reduced-motion support, lazy Three.js study and CSS fallback. Original logo/product photo assets pending. |
| 4. Foundation | Next architecture, database, reusable components | Implemented. PostgreSQL migration is ready. User chose no admin; admin pages, APIs, auth and UI are removed from prepared source. |
| 5. Motion/3D | Welcome, parallax, 3D and transitions | Implemented; keyboard and pointer rotation, on-demand rendering and fallbacks are in code. Browser/WebGL runtime verification remains pending. |
| 6. Website | Core routes and catalogue-first discovery | Prepared source removes product browsing routes and nav sections. `/catalogues` displays the 24 full-document records with brand/title/edition/type, alphabetic brand directory, brand/year/type filters, new-tab preview, same-origin named-file download and a pending QR state. Direct source URLs have been checked; app build/smoke/interaction QA must remain recorded. |
| 7. B2B enquiries | Enquiry capture and notification | Enquiry validation/honeypot and fail-closed production persistence are implemented. Without an admin inbox, configure PostgreSQL and a verified email notification path to access leads. |
| 8. QA | Build, route/form/accessibility/performance | `npm run build`, typecheck and lint must be kept current. External link/PDF-signature tests have been run for 23 IDs; local production route/proxy smoke and browser-based mobile/accessibility/3D QA remain to be logged for the latest changes. |
| 9. Production | Staging and deployment | Current published `main` is live at `https://kreations-hardware.vercel.app/`. The prepared catalogue-only/no-admin patch and catalogue JSON have not been pushed/deployed. PostgreSQL, lead notification, privacy/legal approval and browser QA remain blockers. Vercel Git deployments are disabled. |
| 10. Handover | Source, docs, outstanding list | Catalogue index is provided in `data/catalogues.json`; direct Drive links remain external. The Legs QR link and two corrected editions should be confirmed by the business owner. Push/redeploy through a GitHub-capable workflow. |

## Scope invariant
B2B only; no admin; no product browsing menu/pages; no e-commerce or individual product cards. The catalogue library is the customer-facing discovery flow, with one verified named PDF per separate download. Do not create or publish documents that were not supplied and verified.
