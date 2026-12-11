# Progress — current authoritative state

## 2026-11-29 — PDF catalogue and About Us contact update

### Completed locally
- Converted the four page images embedded in `uploads/KH_WHOLESALE_CATALOG.md` into the actual four-page PDF `public/catalogues/KH_WHOLESALE_CATALOG.pdf` (2,066,027 bytes; SHA-256 `751bd48fd1d116047e045077b73e22666878680fb579b213e6074219654a6720`). The upload itself is Markdown, not a PDF (6,299,342 bytes; SHA-256 `2fe1e675a97b3b4293acd22249bff9a868b63c041f6500e2bfcaf0bedc0a5c62`).
- Made the PDF the only active public catalogue; removed the old TXT copies, page-text index, and search UI. The PDF is image-based, has no OCR/text-search layer, and its QR codes were not decoded or made into separate links.
- `/catalogues` embeds the PDF and offers download/open-in-new-tab links. The header catalogue icon links to it; `/brands` redirects to `/catalogues#catalogue-pdf`; `/api/public-content` exposes only PDF metadata with `searchAvailable:false`.
- Added `Kreationshardwaresupport@gmail.com` as a mailto link on About Us, Contact and the footer. Business phone/address/legal registered-name display is omitted; the visitor phone field remains.
- Changed the lint script to check `app`, `components`, and `lib`, avoiding the generated `next-env.d.ts` issue from linting the repository root.
- Packaged the updated source, PDF and catalogue source upload as `kreations-hardware-pdf-catalogue-updated.zip`. The archive integrity check passed; old search files are absent and the enquiry store is sanitized to `[]`.

### Validation completed locally
- `npm run typecheck`: passed.
- `npm run lint`: passed.
- `npm run build`: passed.
- Production-start smoke: `/`, `/about`, `/catalogues`, `/contact`, `/wholesale`, `/api/health`, `/api/public-content`, `/sitemap.xml`, and `/robots.txt` returned HTTP 200; `/brands` returned 307 to the catalogue anchor; unknown brand slug returned 404.
- PDF route returned HTTP 200, `application/pdf`, 2,066,027 bytes, with the expected SHA-256. The catalogue page includes the PDF object viewer, download and open links. The API reports `brands:[]`, one four-page PDF and `searchAvailable:false`.
- Local About/Contact/footer markup contains the support email mailto link. The Contact page still has the visitor-phone field; business telephone/address/legal-name fields are absent.

### Production and external-system status
- Vercel currently reports production deployment `dpl_Egg2MYnRTn4xLvVoR499HFmoDse1` from main commit `d3d54c7bf6bd41f58e4b09e2fb26d45e4a72cb78`. Live fetches of `/catalogues` and `/about` still showed the earlier Markdown/image implementation and did not show the new PDF or About email.
- Vercel Git deployment creation is disabled; this workspace has no Git metadata/remote or GitHub write path. No production deployment has been made from these local changes.
- WordPress list/search returned `invalid_site`; Google Drive and production PostgreSQL are not connected. Remote files/records were not inspected or deleted.

### Remaining publish steps
1. Publish the updated project under `Kreations-Hardware/` to the linked GitHub `main` branch through an approved write workflow.
2. Manually deploy the new commit to Vercel.
3. Recheck the PDF URL/hash and About/Contact/footer email on the live domain.

## Standing content constraints
- Use only the current four-page PDF and its provided image source for catalogue claims; do not restore older catalogue data, OCR the pages, decode QR codes, or infer unclear text.
- Do not recreate the logo. Keep existing Instagram/Facebook links; WhatsApp remains unconfigured until an approved number is supplied.
- No e-commerce or admin dashboard. Do not claim remote cleanup or production changes before verification.
