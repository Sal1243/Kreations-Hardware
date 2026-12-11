# Implementation roadmap

| Area | Current state | Remaining work |
|---|---|---|
| Catalogue | Current Markdown upload has four embedded page images; a real four-page public PDF is generated | Validate PDF viewer and static route after deployment |
| Search | Removed; active PDF is image-based | Do not OCR/QR-decode without explicit approval; request searchable original if needed |
| Contact | Email appears on About Us, Contact and footer; business phone/address/legal heading hidden | Publish and verify production |
| QA | Typecheck, scoped lint, build and production-start route/PDF/contact smoke tests passed locally on 2026-11-29 | Repeat checks after publishing to production |
| Deployment | Vercel reports `dpl_Egg2MYnRTn4xLvVoR499HFmoDse1` / commit `d3d54c7bf6bd41f58e4b09e2fb26d45e4a72cb78`; live catalogue still shows Markdown | Publish local changes to `main`, manually deploy |
| External stores | WordPress invalid site; Drive/database not connected | Do not claim remote cleanup |

## Guardrails
B2B only. Do not restore the retired TXT/index or old page assets. Do not infer unclear details or create separate QR links.
