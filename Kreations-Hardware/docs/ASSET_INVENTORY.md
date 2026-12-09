# Asset inventory

| Asset | Type / role | Source | Status / rights | Notes |
|---|---|---|---|---|
| `public/images/kreations-hardware-logo.png` | Official Kreations Hardware logo lockup | User-supplied `/home/user/uploads/logo.png` | Supplied business identity asset; original colors and transparency retained | Cropped to visible artwork and resized for responsive web use. Used in the header, footer and welcome intro. |
| `public/images/showroom-hero.jpg` | Wide home/wholesale architectural atmosphere | Generated specifically for this project | AI-generated illustrative environment art; not a Kreations photo/product | No logos/text; not a SKU photo |
| `public/images/architectural-interior.jpg` | Wardrobe/interior storytelling | Generated specifically for this project | AI-generated illustrative environment art | No manufacturer/product claim |
| `public/images/material-study.jpg` | Neutral material/family art | Generated specifically for this project | AI-generated illustrative material still-life | No labels or brand marks |
| `public/favicon.svg` | Temporary abstract KH-site mark | Authored for this website | Presentation graphic; separate from the supplied logo | Consider a square favicon variant if the user requests one. |
| `components/BrandMark.tsx` | Responsive official logo lockup component | User-supplied logo asset | Used in shared site header, footer and welcome intro | Responsive image sizing; decorative image has accessible home-link label. |
| `data/catalogues.json` | 24 catalogue index records with Drive file IDs | User-supplied directory (Page 2/3) | User supplied links; 23 responded anonymously as PDFs; no binaries checked in | 23 source IDs available; one Legs link pending QR rescan |
| Google Drive PDFs | Complete catalogue, price-list, brochure and MRP documents | User-supplied Drive links | Preview returned HTTP 200 and ranged download returned HTTP 206 + `%PDF` for 23 IDs; files remain on Drive | Server download proxy streams PDF and sets display-derived filename. Google Drive sharing settings remain the source of truth. |
| Manufacturer logo assets | Original brand logos | Not supplied | None used | Catalogue cards render actual brand names as text rather than fake logo artwork. |

## Intake/update checklist
Record source title, file ID, Drive sharing status, PDF cover/footer edition, final customer-facing title, document type, edition/year, rights/approval and link-test date. If titles differ from the linked PDF, display the edition verified in the document and preserve the supplied label for traceability. Keep the original Drive file as the source of truth. For missing links, do not infer IDs from QR codes or substitute other URLs; mark the entry unavailable until the user supplies the correct ID.
