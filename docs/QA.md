# QA Notes

## Automated checks (2026-12-10)

- `npx --no-install oxlint src` ✅ pass
- `npm run build` ✅ pass (Next.js production build, static prerender)
- Local dev smoke: `npm run dev -- --port 3010` served HTTP 200.

## Background Gradients & Visual Polish (2026-12-11)

- Added radial gradient background to Countries section (`radial-gradient(circle at center, rgba(255,138,61,0.08) 0%, rgba(255,138,61,0) 100%)`).
- Implemented FAQ background with black overlay (`linear-gradient(180deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.5) 100%)`) + `/design/faq-bg.jpg` matching spec.
- Verified all section backgrounds align with openfig extracted assets.
- Production build succeeded without Turbopack CSS syntax errors.


## Structural smoke checks

Confirmed rendered HTML contains key sections/anchors:
- `data-qa` markers for major sections (header/hero/growth/stats/services/how/payment-methods/features/story/advantages/audience/affiliate/reviews/testimonials/countries/faq/blogs/payments/footer)
- `#signup` anchor exists
- Signup dialog markup present (`Create your Inforisen account`)

## Manual checks still recommended (before submission)

1. Visual compare against Figma at 1920px and 1440px (spacing, type sizes, alignment, overlays).
2. Responsive pass at 1024px, 768px, 390px (no horizontal overflow, readable type, tap targets).
3. Interaction pass:
   - header scroll state + mobile menu
   - theme toggle
   - services tabs
   - audience/FAQ accordions
   - testimonial arrows/drag scroll
   - signup dialog open/close (CTA, Escape, backdrop)
4. Accessibility pass: keyboard navigation, focus visibility, dialog focus trap (basic), contrast on light theme.
5. Asset fidelity pass: replace fallback/approximate assets with exact Figma exports where needed.

## Known gaps / risks

- No automated pixel-diff/geometry verification was run against `spec.json` in this pass.
- Some assets are placeholders/fallbacks because corresponding openfig-export images were missing from temp assets:
  - payment strip includes repeated/representative logos for unavailable local-wallet brand marks
  - UK flag uses a generated SVG (not Figma-exported asset)
  - some blog/visual composites use closest available exported images
- Light theme is token-derived (Figma provided dark design as primary target).
- Motion is present but minimal; can be expanded with section reveals/parallax after visual QA.