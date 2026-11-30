# Implementation roadmap

| Phase | Scope | Status |
|---|---|---|
| 1. Discovery | Repository, PDF, WordPress, Vercel, business inputs | Completed discovery. Workspace initially empty; PDF absent; WordPress `invalid_site`; user later supplied repo and matching Vercel project was found. Remote main is README-only; write-access blocker recorded. |
| 2. Context engineering | Persistent context and decisions | Core context and handover docs created; keep progress and decisions current. |
| 3. Creative design | Design system, environments, motion and 3D | Implemented with locally generated illustrative environment/material art, explicit provenance labels, cinematic hero, editorial sections, reduced-motion support, lazy Three.js study and CSS fallback. Original logo/product assets pending. |
| 4. Foundation | Next architecture, database, reusable components, admin auth | Implemented. PostgreSQL migration and HMAC-cookie admin auth are ready; production secrets/database not configured. |
| 5. Motion/3D | Welcome, parallax, 3D and transitions | Implemented; keyboard and pointer rotation, on-demand rendering and fallbacks are in code. Browser/WebGL runtime verification remains pending. |
| 6. Website | Core routes and verified-category discovery | Implemented. Product/manufacturer/catalogue data stays empty pending approved source assets. |
| 7. B2B/admin | Enquiries, quotations, admin content management | Implemented. Development/API tests passed for validation, honeypot, enquiry capture/lead visibility/status update, admin auth, and category/manufacturer/product/catalogue create/delete plus settings validation. Production requires PostgreSQL, admin values and optional Resend settings. |
| 8. QA | Build, route/form/admin/accessibility/performance | Typecheck, lint, build, development route/API smoke and production fail-closed smoke passed. Browser-based mobile/accessibility/3D/PDF QA remains pending because no browser runtime is available in the workspace. |
| 9. Production | Staging and deployment | Matching Vercel project exists. Blocked pending repo write/push, PostgreSQL, secrets, privacy/legal approval, verified source data, admin-scope confirmation and browser QA. |
| 10. Handover | Code, docs, admin setup, outstanding list | Documentation is in place; final handover awaits authentic business inputs, visual QA and deployment configuration. |

## Scope invariant
The B2B-only override remains in force throughout all phases. No e-commerce components, routes, database tables or integrations may be introduced.
