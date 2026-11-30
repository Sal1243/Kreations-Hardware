# Kreations Hardware — B2B Digital Showroom

A Next.js 15 / React 19 / TypeScript corporate website for wholesale product discovery, verified manufacturer and catalogue information, and business enquiries. There is intentionally **no e-commerce**: no cart, checkout, payment gateway, retail accounts or orders.

## Run locally

```bash
cp .env.example .env.local
npm install
npm run dev
```

The local development server listens on `http://localhost:3000`. Local enquiry and content changes are written to `data/enquiries.json` and `data/catalog.json` for development only. Set `ADMIN_PASSWORD` in `.env.local` to enable the admin sign-in locally.

## Build checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Production notes

Production submissions require a persistent PostgreSQL `DATABASE_URL`; run `db/migrations/0001_init.sql` first. Configure both `ADMIN_PASSWORD` and `ADMIN_SECRET`. Email notifications are optional and need a verified Resend sender plus `RESEND_API_KEY`, `ENQUIRY_NOTIFICATION_EMAIL`, and `ENQUIRY_FROM_EMAIL`. See `docs/DEPLOYMENT_GUIDE.md`.

## Data status

The supplied business PDF (`KH WHOLESALE ALL BRANDS PDF.pdf`) and WordPress content were not available to this workspace. Accordingly, no product SKUs, manufacturer names, catalogue links, legal identity, contact details or social URLs have been invented. Six portfolio categories reflect only the project brief; product, brand and catalogue records start empty and can be added from `/admin` after they are verified. The generated architectural visuals are illustrative art direction, not authentic business or product photography.

## Source of truth

Project decisions and handover details live in `CLAUDE.md` and `docs/`. Keep `docs/PROGRESS.md` and `docs/DECISIONS.md` current as the project evolves.
