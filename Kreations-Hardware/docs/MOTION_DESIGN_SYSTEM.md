# Motion design system

## Principles
Purposeful, restrained movement communicates material, precision and spatial relationships. Avoid motion that delays reading, blocks access or competes with enquiry completion.

## Implemented motion
- Home-only cinematic brand introduction now displays the user-supplied Kreations Hardware logo; it skips, remembers per tab/session and disables for `prefers-reduced-motion`.
- Hero image reveal and restrained type entrance.
- `data-reveal` IntersectionObserver reveals re-registered on route changes.
- GSAP + ScrollTrigger scrub/parallax for the architectural story scene.
- Hover lift/zoom and directional arrow motion on portfolio cards.
- Three.js drag-to-rotate material study and selectable illustrative finishes, lazily mounted near viewport, on-demand rendered and supplied with a CSS fallback.
- Mobile navigation and enquiry-form feedback.
- Native browser PDF preview plus download/open controls for the active catalogue; no text-search UI or extracted QR destinations.
- Premium route fade/translate transitions.

## Tokens and accessibility
Transitions typically use 0.2–0.9 seconds, easing from `cubic-bezier(.2,.7,.2,1)`. `prefers-reduced-motion` removes nonessential animation and the intro. Scroll reveals remain visible if JavaScript/IntersectionObserver is unavailable. Forms prioritize focus, keyboard and completion.

## Performance policy
No always-running canvas loop. Three.js starts only when near viewport; pixel ratio is capped at 1.5; resources are disposed. GSAP is dynamically imported only for the story scene. Use one heavy visual experience at a time and do not add uncompressed product models without a performance budget.

## Future work
Once authentic product assets arrive, plan a verified product-specific viewer and genuine product hotspot annotations. Do not imply mechanical function without manufacturer-approved media/specifications.
