# 3D experience specification

## Current prototype
`components/ThreeHardwareViewer.tsx` builds a generic cabinet-pull-like geometry from Three.js cylinders and illustrative metal materials. It supports pointer-drag rotation and an explanatory hotspot. It is clearly illustrative, not a product SKU or specification. Rendering is on demand with a CSS fallback if WebGL fails.

## Architectural storytelling
`components/ScrollStory.tsx` dynamically imports GSAP/ScrollTrigger for a subtle interior-image scale/translation on scroll. This is editorial art direction, not a real installation claim.

## Catalogue / asset constraints
The active source is the current four-page image-based catalogue PDF. Do not infer a specific 3D product feature from the page artwork, do not OCR or decode QR codes, and do not reuse the retired TXT/older catalogue. No genuine product model or product photography was supplied. The official company logo remains `public/images/kreations-hardware-logo.png` and must not be recreated.

## Future 3D intake
For each approved model, capture source/licence, manufacturer/product IDs, approved mechanical behavior, polygon/texture budget, fallback media, accessibility text and responsive test results. Publish only after rights and product claims are approved.
