# Deployment guide

## Current Git/Vercel handoff status — 2026-11-29
- User-supplied repo: `https://github.com/Sal1243/Kreations-Hardware.git`.
- Remote `main` currently contains only `README.md` at initial commit `2147d5e`; the showroom built in this workspace has not been committed or pushed.
- The Vercel account has a matching `kreations-hardware` project linked to that GitHub repository and `main`. Its Git-triggered deployments are disabled; a manual Vercel deployment is needed after the site commit exists.
- The GitHub connector is unsupported in this Arena session, and this workspace has no GitHub write credential/credential helper. The agent therefore cannot push the commit from here. Do not deploy the current remote `main`—it does not contain the site.
- The alias currently returns 404 because its `READY` deployment used the README-only `main` commit. Vercel reports `framework: null`, no deployable `functions/static/services` output, and no prepared files. The Vercel deployment is technically READY but serves no app.
- The Vercel project has no database/admin/mail environment configured. A production deployment without these settings would reject form submissions (503) and disable admin login; it must not be presented as lead-ready.

## Local development
1. Node 20+.
2. `cp .env.example .env.local`.
3. Set a strong local `ADMIN_PASSWORD`; optional local `ADMIN_SECRET`.
4. `npm install && npm run dev`.
5. Use local JSON persistence for development only. Local JSON is not durable serverless storage.

## Before production deploy
1. Confirm whether the secure admin dashboard is to remain private or be removed. The current workspace build retains the private admin. The user previously asked for a landing-page-focused experience without admin; this scope has not yet been confirmed.
2. Confirm authentic logo, source PDF, manufacturer/product/catalogue details, image rights, registered legal identity, business contact/social data and privacy/retention text.
3. Get repository write access through an approved GitHub-capable workflow; commit and push the tested site to the requested repository/branch. Do not paste a PAT or password into chat.
4. Configure the existing Vercel `kreations-hardware` project as Next.js (root `/`, build `npm run build`, install `npm ci`) and confirm production branch `main`. Automatic Git deployments are disabled in project settings; enable only if desired, or trigger a manual deployment from the exact new commit.
5. Provision managed PostgreSQL. Set `DATABASE_URL`, `DATABASE_SSL=true`, `DATABASE_SSL_VERIFY=true`; apply `db/migrations/0001_init.sql` using a controlled migration connection.
6. Set `ADMIN_PASSWORD` and `ADMIN_SECRET` as sensitive/secret environment variables for production and preview as appropriate. Do not reuse local QA credentials.
7. Set `NEXT_PUBLIC_SITE_URL` to the approved canonical HTTPS domain. Do not invent or attach a custom domain; user approval and DNS configuration are required.
8. Optional email notification: set `RESEND_API_KEY`, `ENQUIRY_NOTIFICATION_EMAIL`, and `ENQUIRY_FROM_EMAIL` after sender-domain verification.
9. Optional WhatsApp: set `NEXT_PUBLIC_WHATSAPP_NUMBER` to a verified international number or save through admin settings.
10. Build with `npm ci && npm run typecheck && npm run lint && npm run build`.
11. Verify staging: routes, persistent database submission/admin listing, email notification, WhatsApp/social links, PDF preview/download/QR, auth rejection/acceptance, rate limiting, reduced motion, mobile and WebGL fallback.
12. Promote to production only after business approval.

## Environment policy
- **Development:** local JSON fallback, local-only credentials, no fake business data.
- **Staging:** separate database, protected deployment, non-sensitive QA enquiries.
- **Production:** PostgreSQL required; local filesystem writes disabled; secrets managed in Vercel; canonical origin explicitly configured.

## Backups, migrations and monitoring
- Schedule encrypted database backups; establish retention and restore tests.
- Apply migrations as a controlled deployment step, not on public request startup.
- Monitor Vercel build/function errors, database connectivity, Resend failures and form conversion without logging secrets or message contents to general logs.
- `GET /api/health` reports configuration booleans; it is not a database connectivity check.

## Production blockers
GitHub write access is not available to this agent session. The matching Vercel project is present but has no production database, admin secrets, mail sender, privacy approval or verified source data. Until the site commit is in the connected repo and persistent storage is configured, do not claim a live production-ready launch.
