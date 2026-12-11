# Risk register

| Risk | Impact | Current state / mitigation | Next step |
|---|---|---|---|
| Updated source is not in production | Live Vercel catalogue still serves Markdown and the four artwork PNGs | Local source contains the PDF and email-only business contact; Vercel reports `dpl_Egg2MYnRTn4xLvVoR499HFmoDse1` | Publish source to `main`, then manually deploy and smoke-test |
| No GitHub write path | Workspace cannot publish changes to linked repository | Git auto-deploy is disabled; no Git metadata/remote or GitHub write access here | User to publish bundle or provide approved write path |
| Image-only PDF is not searchable | Product/brand text queries cannot be served from an index | No OCR/search index is used; avoid unsupported claims | Request searchable original/PDF or explicit OCR approval if needed |
| Broken legacy image | Old deployed route requests a page image that fails in the screenshot | New local `/catalogues` uses the actual PDF viewer and static PDF asset | Verify static PDF response after deployment |
| WordPress/Drive/database not checked | Remote files/records may remain | WordPress returned `invalid_site`; Drive and production persistence are not connected | Do not claim remote cleanup |
| Business/lead readiness | Production lead writes fail without DB; notification path not configured | Enquiry writes fail closed; no admin inbox | Configure approved persistence/notifications before production lead collection |
| Unverified company details | Legal name, business phone/address and hours remain unknown | These are not displayed publicly; email is confirmed | Keep details hidden until explicitly supplied |
| WhatsApp | WhatsApp link requires a number | Not configured | Wait for an approved user-provided number |
