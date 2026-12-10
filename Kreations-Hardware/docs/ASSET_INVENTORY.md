# Asset inventory

| Asset | Type / role | Source | Status / notes |
|---|---|---|---|
| `uploads/KH_WHOLESALE_ALL_BRANDS_catalogue.md` | User's original active catalogue | User upload | 4,946,460 bytes; SHA-256 `1ea56f5f204ca8f4f85971cbb53d9d393134547c7a1fa603263ebdda7a77add6`. Preserve unchanged. Contains four embedded full-page PNG data URIs, original logos, product information and QR codes. |
| `public/catalogues/KH_WHOLESALE_ALL_BRANDS_catalogue.md` | Exact download copy served by the website | Byte-for-byte copy of the supplied upload | Hash verified equal to the original. Download is Markdown (.md), not PDF. |
| `public/images/kh-wholesale-catalogue-page-01.png` through `-04.png` | Full-page visual previews | Extracted from the supplied Markdown | PNG payload bytes extracted without editing; used to display the original four pages. QR codes remain in the page images; no QR decoding/extraction into links was performed. |
| `public/images/kreations-hardware-logo.png` | Official Kreations Hardware logo lockup | User-supplied logo asset | Existing supplied artwork; do not recreate or replace. |
| `public/images/showroom-hero.jpg` | Home/wholesale architectural atmosphere | Generated for this project | Illustrative environment art, not an actual Kreations/product photo. |
| `public/images/architectural-interior.jpg` | Interior storytelling | Generated for this project | Illustrative environment art. |
| `public/images/material-study.jpg` | Material-study visual | Generated for this project | Illustrative still life, not a product/specification. |
| `public/favicon.svg` | Website favicon | Authored for this project | Site presentation mark, separate from the supplied company logo. |
| `data/catalogues.json` | Legacy structured catalogue index | Local app data | Empty array; no previous catalogue records are active. |

Embedded PNG payload SHA-256 checks (each static extraction matches its Markdown data URI byte-for-byte):
- Page 1: `8e829e059b8221394b9508b032b137c73d9e1ce0b245c060691cb909f4008aac`
- Page 2: `3c6bb311f88d7a821e1dbbb0ea31c548ff1b26ae089c77a09a5d61e1c5eae0c5`
- Page 3: `7ebb0288ab6db03a8b630db050dbfc79551857aa703c257f99b33a3644873743`
- Page 4: `cd993ab6eb2c585c67d523b2a28be37d3fe41a3413cfbe6cace873e75f721b1b`

## Remote stores not verified/cleared
- Previous individual PDF files were externally hosted on Google Drive. The Drive connector is not available, so those remote files were not deleted; only their active site references and download endpoint were removed.
- WordPress media-library/list/search calls returned `invalid_site`. WordPress media and any separate knowledge base could not be inspected or changed.
- Production health reports `persistenceConfigured:false`; no catalogue database was accessible. No claim is made that remote Drive, WordPress or database content was deleted.

## Update rules
- Keep product/brand/catalogue content sourced only from the supplied Markdown and embedded images.
- Do not merge older catalogues, OCR/transcribe page images, decode QR codes or create standalone QR links.
- Preserve exact source bytes. If visual preview images need re-extraction, extract directly from the original file and verify each payload against its embedded bytes.
- Never recreate the user-supplied Kreations Hardware logo. Keep existing supplied Instagram/Facebook links; WhatsApp needs a user-approved number.
