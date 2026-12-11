# 3D experience specification

## Current prototype
`components/ThreeHardwareViewer.tsx` builds a generic cabinet-pull-like geometry from Three.js cylinders and metal material. It supports pointer drag rotation, three illustrative material treatments and an explanatory hotspot. This is explicitly labelled **illustrative**, not a product SKU or specification. The view renders on demand, caps pixel ratio and provides a CSS fallback if WebGL creation/context fails.

## Architectural storytelling
`components/ScrollStory.tsx` dynamically imports GSAP and ScrollTrigger to scrub a subtle interior image scale/translation against scroll. It is a parallax editorial experience, not a claim about a real Kreations installation.

## Asset constraints
No genuine product model or product photographs were supplied. The official company logo is present and integrated, and the current catalogue is the supplied Markdown file with embedded page images (not a PDF). Brand artwork remains inside that source; no separate manufacturer-logo files were supplied. Consequently, there is no actual product-specific 3D mechanical sequence, hotspot or specification. No mechanism (hinge/drawer/lock/etc.) is portrayed as a real product feature.

## Future 3D intake
For each approved model, capture source/licence, manufacturer and product IDs, approved mechanical behavior, part naming, target polygon/texture budget, fallback media, accessibility text and responsive test results. Preferred delivery: optimized glTF/GLB with compressed textures, lazy loading, adaptive quality and reduced-motion fallback. Do not publish until source rights and product claims are approved.
