# Deployment guide

## Current production
- Vercel project `kreations-hardware` (`prj_MOBgO5I6WZEShYDvgxDfZTwS3rYs`), repo `Sal1243/Kreations-Hardware`, branch `main`, root `Kreations-Hardware/`.
- Latest confirmed production deployment `dpl_Egg2MYnRTn4xLvVoR499HFmoDse1` from main commit `d3d54c7bf6bd41f58e4b09e2fb26d45e4a72cb78`, `READY`/`PROMOTED`.
- Live `/catalogues` still showed the previous Markdown file with embedded page images, and `/about` did not show the newly added support email. Local PDF/contact changes are not live.
- Git deployments are disabled; the workspace has no Git metadata/remote or GitHub write path.

## Local updates
- Source: `uploads/KH_WHOLESALE_CATALOG.md` (6,299,342 bytes; SHA-256 `2fe1e675a97b3b4293acd22249bff9a868b63c041f6500e2bfcaf0bedc0a5c62`).
- Public PDF: `public/catalogues/KH_WHOLESALE_CATALOG.pdf`, four pages, 2,066,027 bytes; SHA-256 `751bd48fd1d116047e045077b73e22666878680fb579b213e6074219654a6720`.
- PDF replaces the old TXT; no OCR/search index or QR decoding is active.
- About Us, Contact and footer display `Kreationshardwaresupport@gmail.com`; business phone/address and legal registered-name heading are removed. Visitor phone field remains.

## Publish steps
1. Run `npm ci`, `npm run typecheck`, `npm run lint`, `npm run build`.
2. Publish source under `Kreations-Hardware/` on linked `main` through an approved GitHub workflow.
3. Manually deploy the resulting commit to Vercel.
4. Verify `/catalogues` viewer/download and static PDF status/type/hash; verify About/Contact/footer email and absence of business phone/address/legal heading.

## External systems
WordPress returned `invalid_site`; Google Drive and production PostgreSQL are not connected. No remote cleanup is confirmed.
