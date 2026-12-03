# Security requirements

## Implemented
- No admin dashboard, admin pages, admin APIs, public content editor or enquiry-inbox endpoint is included.
- Zod server-side enquiry validation, field length caps, honeypot and process-local submission throttling.
- HTTPS-only social/external manufacturer URL validation; no arbitrary HTML input surface.
- PostgreSQL parameters are bound in queries.
- Security headers: `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`.
- Production without a database refuses enquiry writes rather than returning a false success.
- Database and Resend credentials are server-only environment variables.

## Before launch
- Add shared rate limiting/WAF and origin/CSRF checks for a multi-instance deployment.
- Set a strict Content-Security-Policy after validating Three.js and image sources.
- Configure database TLS, least-privilege role, backups and restore drills.
- Configure a verified Resend sender and recipient so staff can receive enquiry notifications; retain only lead data needed for business response and publish a privacy notice/retention schedule.
- Review dependency audit and perform security testing before production lead collection.
