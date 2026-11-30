# Security requirements

## Implemented
- Admin password held server-side; HMAC-signed, 8-hour, HttpOnly, Secure-in-production, SameSite=Strict cookie.
- Admin route/API authorization checks; secrets never returned by API.
- Production requires both `ADMIN_PASSWORD` and `ADMIN_SECRET`.
- Zod server-side enquiry validation, field length caps, honeypot and process-local submission/login throttles.
- HTTPS-only social/external manufacturer URL validation; no arbitrary admin HTML.
- PostgreSQL parameters are bound in queries; no SQL interpolation from user input except a table name selected from a server-side enum.
- Security headers: `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`.
- Production without database refuses enquiry/content writes.

## Before launch
- Use strong secret-manager values and rotate them periodically.
- Restrict admin access by operational policy/MFA at hosting layer if available.
- Add shared rate limiting/WAF and origin/CSRF checks for a multi-instance deployment.
- Set a strict Content-Security-Policy after validating Three.js and image sources.
- Configure database TLS, least-privilege role, backups and restore drills.
- Configure verified Resend sender; retain only lead data needed for business response; publish privacy notice/retention schedule.
- Add authenticated media upload/object storage with file type, size and malware checks if upload is enabled.
- Review dependency audit and penetration test before production.
