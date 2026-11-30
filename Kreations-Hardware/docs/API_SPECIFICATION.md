# API specification

All browser calls use same-origin paths. JSON responses include a descriptive error on failure.

## Public
### `GET /api/health`
Returns service, persistence/admin configuration booleans and `ecommerce:false`. No secrets.

### `GET /api/public-content`
Returns only published categories, products, brands and catalogues. Public cache is short (`s-maxage=60`, stale while revalidate 300).

### `POST /api/enquiries`
Accepts JSON: `{type,name,company?,email,phone,product?,quantity?,message,source?,website?}`. `type` is `product|wholesale|quote|contact`. `product` may contain more than one requested item/category. Server-side Zod checks lengths/formats. Honeypot and process-local rate limit are applied. Successful local/dev or configured DB write returns `201` with enquiry ID. Production without `DATABASE_URL` returns `503`; never fakes persistence. Optional Resend notification runs after save.

## Admin
Admin APIs require signed `kh_admin_session` HttpOnly/SameSite=Strict cookie.
- `POST /api/admin/login` `{password}`; rate-limited; reads `ADMIN_PASSWORD`, and requires `ADMIN_SECRET` in production.
- `POST /api/admin/logout` clears session cookie.
- `GET /api/admin/content` returns all managed content/settings.
- `POST /api/admin/content` supports `upsert`/`delete` for category/brand/product/catalogue and `settings` update.
- `GET /api/admin/enquiries` returns up to 500 newest enquiries.
- `PATCH /api/admin/enquiries` `{id,status}` updates status.

## Rate limiting / CSRF
Public/login limits are process-local. SameSite Strict cookie reduces cross-site request risk. Before multi-instance production, add a shared rate-limit store/WAF and origin checking. Do not treat in-memory limits as a durable production abuse-control service.

## No-commerce invariant
No shopping, checkout, payment, order or retail-account API is exposed.
