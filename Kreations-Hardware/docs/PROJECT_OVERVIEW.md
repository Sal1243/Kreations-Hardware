# Project overview

## Purpose
A B2B website for Kreations Hardware with one active wholesale catalogue, project enquiries and verified contact information. The current catalogue is an actual four-page PDF created from the user's latest upload.

## Active catalogue
- Source upload: `uploads/KH_WHOLESALE_CATALOG.md` (6,299,342 bytes; SHA-256 `2fe1e675a97b3b4293acd22249bff9a868b63c041f6500e2bfcaf0bedc0a5c62`), containing four embedded page images.
- Public PDF: `public/catalogues/KH_WHOLESALE_CATALOG.pdf` (four pages; 2,066,027 bytes; SHA-256 `751bd48fd1d116047e045077b73e22666878680fb579b213e6074219654a6720`).
- This image-based PDF has no text-search layer. No OCR or QR decoding was performed; QR codes remain in the page artwork.
- The prior TXT catalogue and its page search index are removed from active/public use. Structured categories, brands, products and catalogues remain empty.

## Public experience
- `/catalogues`: PDF viewer, download and open-in-new-tab links.
- Header catalogue icon opens the PDF; `/brands` redirects to the PDF viewer because no image OCR/search index exists.
- `/about`, `/contact` and footer show the clickable public email `Kreationshardwaresupport@gmail.com`.
- Business phone, address and legal registered-name heading are not displayed. Enquiry forms still request the visitor's phone number.
- No product browsing, e-commerce, admin dashboard or enquiry inbox.

## Implementation
Next.js 15 App Router, React 19, TypeScript and custom CSS. PostgreSQL is not configured in production (`persistenceConfigured:false`); lead writes fail closed without a database.

## Deployment status
Vercel currently reports production deployment `dpl_Egg2MYnRTn4xLvVoR499HFmoDse1` from main commit `d3d54c7bf6bd41f58e4b09e2fb26d45e4a72cb78`. A live `/catalogues` page fetch still showed the previous Markdown catalogue and embedded page images. The local PDF/contact changes are not live. Vercel Git deployments are disabled and the workspace has no GitHub write path.

## External systems
WordPress list/search returned `invalid_site`; its media library and any separate knowledge base could not be inspected or changed. Google Drive and production PostgreSQL are not connected; remote cleanup cannot be confirmed.
