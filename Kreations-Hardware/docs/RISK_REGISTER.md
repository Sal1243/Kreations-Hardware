# Risk register

| Risk | Impact | Current mitigation | Owner / next step |
|---|---|---|---|
| Source business PDF missing | Logo, QR links, manufacturer list, catalogue assets and contact info unavailable | Transparent empty states; no invented data; record requested inputs | Business owner: upload `KH WHOLESALE ALL BRANDS PDF.pdf` |
| WordPress connector invalid site | Cannot inspect current content/media | No writes performed; do not treat integration as a CMS source | Reconnect the correct WordPress site / provide URL |
| Legal/contact data absent | Footer/contact obligations incomplete; social/WhatsApp cannot be enabled | Editable marked placeholders; links absent unless verified | Business owner: approve legal name and contact channels |
| No production database | Leads/content cannot be durably stored in Vercel | Production API writes fail closed; local JSON only in development | Provision Postgres, apply migration, add `DATABASE_URL` |
| Admin credentials absent | Admin login unavailable | No hardcoded default password; environment-based auth | Set `ADMIN_PASSWORD` + `ADMIN_SECRET` securely |
| Email provider absent | No enquiry notification email | Leads persist to database; optional Resend call only when configured | Configure verified sender + Resend key |
| GitHub write access unavailable | Workspace code cannot be committed to the supplied repo from this session | GitHub connector is unsupported and no local credential helper/token is available; remote main still contains only README | Push the reviewed site commit using an approved GitHub-capable workflow; then trigger Vercel deployment |
| Vercel production setup incomplete | Forms/admin are not operational for live business leads | Matching `kreations-hardware` project is linked to the supplied repo; no DB or admin/mail env vars; Git-triggered deployments disabled | Configure PostgreSQL, secrets, email if desired, canonical HTTPS origin; manually deploy after source commit |
| Admin scope unresolved | Committing may conflict with request for a no-admin landing page | Current code retains secure private admin and multi-route showroom | Confirm whether to remove admin or keep it private before pushing |
| Illustrative AI art mistaken for product imagery | Misrepresentation risk | Asset inventory and visible disclaimers; category/product detail labels | Replace with licensed authentic assets before publication |
| Process-local rate limit is not shared | Abuse may bypass across serverless instances | Low process guard included | Add shared rate limiter / WAF before launch |
| Admin media accepts URLs, no upload pipeline | Asset provenance/upload review not automated | Admin policy; HTTPS/site-path inputs | Build authenticated object-storage uploader with validation if needed |
