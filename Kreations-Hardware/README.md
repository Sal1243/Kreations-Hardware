# Kreations Hardware — Wholesale Catalogue

A Next.js 15 / React 19 / TypeScript B2B website for the Kreations Hardware wholesale catalogue and project enquiries.

## Run locally

```bash
npm ci
npm run dev
```

The development server listens on port 3000. Local enquiry submissions use `data/enquiries.json`; production writes fail closed unless PostgreSQL is configured.

## Active catalogue

- Source upload: `uploads/KH_WHOLESALE_CATALOG.md` (6,299,342 bytes; SHA-256 `2fe1e675a97b3b4293acd22249bff9a868b63c041f6500e2bfcaf0bedc0a5c62`). It contains four embedded catalogue page images.
- Public catalogue: `public/catalogues/KH_WHOLESALE_CATALOG.pdf` (four pages; 2,066,027 bytes; SHA-256 `751bd48fd1d116047e045077b73e22666878680fb579b213e6074219654a6720`).
- The PDF was generated from those four supplied images. QR codes remain within the page artwork; none were decoded or made into separate links.
- The PDF is image-based and has no OCR text-search layer. The old TXT source/index is no longer active.

`/catalogues` embeds the PDF with a download and open-in-new-tab option. The header catalogue icon links to the PDF. Text search is not offered for this image-based version.

## Public contact details

- `Kreationshardwaresupport@gmail.com` appears as a clickable `mailto:` link on the About Us page, Contact page and footer.
- Business phone, business address and the legal registered-name heading are not shown. The enquiry form still asks visitors for their phone number.

## Build checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Deployment status

The local PDF and contact updates are not yet live. Vercel currently reports production deployment `dpl_Egg2MYnRTn4xLvVoR499HFmoDse1` from main commit `d3d54c7bf6bd41f58e4b09e2fb26d45e4a72cb78`; live `/catalogues` still showed the previous Markdown file and embedded page images, and live `/about` did not show the new support email. Vercel Git deployments are disabled and this workspace has no GitHub write path. Publish the updated project under `Kreations-Hardware/` through an approved GitHub workflow, then manually deploy.

WordPress list/search calls returned `invalid_site`; its media library could not be checked. Google Drive is not connected. Production PostgreSQL is not configured, so remote content cleanup cannot be confirmed.

## Project constraints

- No admin dashboard or e-commerce flow.
- Do not restore the retired TXT/index or combine it with the PDF.
- Do not OCR the page images or decode QR codes without new approval.
- Do not recreate the supplied logo. Keep existing Instagram/Facebook links; WhatsApp remains unconfigured until an approved number is supplied.
