# Implementation roadmap

| Area | Current state | Remaining work |
|---|---|---|
| Source intake | User supplied one exact four-page Markdown catalogue with embedded PNGs | Preserve the source and QR codes unchanged; no OCR, QR decoding or merge |
| Local catalogue UI | `/catalogues` shows the four full-page images and downloads the original `.md`; `/brands` routes to the original brand-artwork page | Browser-based desktop/mobile review when an approved browser QA environment is available |
| Active catalogue records | `data/catalogues.json` is empty; only one static metadata record points to the supplied Markdown file | Do not re-add previous catalogue/price-list/brochure entries |
| Legacy links and download system | Old PDF cards/browser, Drive URL construction, and `/api/catalogues/[id]/download` removed | Remote Google Drive originals remain unverified/undeleted until authorized Drive access exists |
| WordPress | List/search calls returned `invalid_site`; media/knowledge base not inspected | Correct site connection needed before any WordPress deletion can be confirmed |
| Local build / QA | `npm run build`, `npm run typecheck`, and `npm run lint` pass; source file and all four images pass local hash/response checks | Visual browser review and production smoke after deployment |
| Production deployment | Vercel remains on older promoted deployment; replacement is local only | Publish source via approved GitHub write workflow, then manually deploy because Git-triggered deploys are disabled |
| Leads / runtime configuration | Production persistence remains false; no admin inbox | Database/notification/privacy approvals are separate launch work; do not change them for catalogue replacement |

## Scope guardrails
B2B only; no admin; no product browsing menu/pages; no e-commerce or product cards. Use only the uploaded Markdown file and its page images for product, brand and catalogue answers. Do not retain, merge or cite prior catalogue files/records. Keep the source byte-identical and QR codes embedded.
