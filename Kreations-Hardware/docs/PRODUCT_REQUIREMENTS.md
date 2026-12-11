# Active catalogue requirements

## Exclusive source
- The sole active product, brand and catalogue source is `/home/user/uploads/KH_WHOLESALE_ALL_BRANDS_catalogue.md` (4,946,460 bytes; SHA-256 `1ea56f5f204ca8f4f85971cbb53d9d393134547c7a1fa603263ebdda7a77add6`). This Markdown attachment supersedes the earlier expectation of a master PDF.
- Preserve it exactly, including its four embedded full-page PNG images, logos, product information and QR codes. The website serves the byte-identical copy at `public/catalogues/KH_WHOLESALE_ALL_BRANDS_catalogue.md` and previews byte-identical extracted page images at `public/images/kh-wholesale-catalogue-page-01.png` through `-04.png`.
- The on-page preview shows all four complete images. The direct download is the original `.md` file, not a PDF.
- Do not merge prior catalogues, cite old entries, OCR/transcribe image-only content, decode QR codes or extract them into separate links. Do not invent product or brand details, prices, specifications, availability or destinations.

## Current experience
- `/catalogues` presents the original four pages and a download action for the exact source Markdown.
- `/brands` redirects to the source's brand-artwork page (page 4). Per-brand slug pages are not available because structured brand names were not provided separately.
- Global search returns only one static catalogue-title/description record. It does not index or OCR the page images.
- `data/catalogues.json` is `[]`. Earlier 24 Drive-based records and the old PDF browser/card components and download proxy have been removed from the active application.

## Remote stores / boundaries
- Older PDF files that were hosted on Google Drive were removed from active site references, but the remote originals were not deleted: no Drive connector is connected.
- WordPress media/list/search calls returned `invalid_site`; no WordPress files or separate knowledge base could be inspected or changed.
- Production health reports `persistenceConfigured:false`; no connected database catalogue store was verified. Do not claim remote or database deletion beyond the confirmed empty local JSON/current UI.

## Other product/brand paths
- Do not add product browsing, SKU cards, individual product pages, price tables, fabricated brand directories, logos or catalogue links.
- No cart, checkout, payment, admin/CMS or enquiry inbox.
- Preserve the supplied company logo artwork and current social links; WhatsApp requires an approved number from the user.
