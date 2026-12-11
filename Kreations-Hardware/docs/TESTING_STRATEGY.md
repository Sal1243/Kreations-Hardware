# Testing strategy

## Source / PDF
- Confirm source `uploads/KH_WHOLESALE_CATALOG.md` hash `2fe1e675a97b3b4293acd22249bff9a868b63c041f6500e2bfcaf0bedc0a5c62`.
- Confirm public PDF `public/catalogues/KH_WHOLESALE_CATALOG.pdf` is a valid four-page PDF with SHA-256 `751bd48fd1d116047e045077b73e22666878680fb579b213e6074219654a6720`.
- Confirm old TXT/index and old image URL references are absent from active/public source. Do not OCR or decode QR codes.

## Catalogue routes
- `/catalogues`: HTTP 200, embedded viewer, download and open links.
- `/catalogues/KH_WHOLESALE_CATALOG.pdf`: HTTP 200, `application/pdf`, body hash matches.
- `/api/public-content`: one PDF catalogue, `brands:[]`, `searchAvailable:false`.
- `/brands` redirects to `/catalogues#catalogue-pdf`; brand slug pages return 404.
- Confirm no broken `<img>` references to legacy catalogue page PNGs.

## Contact/site
- About Us, Contact and footer show `mailto:Kreationshardwaresupport@gmail.com`.
- No business phone/address/legal-name heading appears in page markup or organization JSON-LD.
- Visitor phone input remains on enquiry forms.
- Run `npm run typecheck`, `npx eslint app components lib`, `npm run build`; smoke the main public routes, API, sitemap and robots.

## Deployment
Repeat checks after publishing and promoting a new Vercel deployment. WordPress, Drive and production DB cleanup remain unverified.
