# Implementation Notes

## What was built

A single-page Next.js App Router landing page (`src/app/page.tsx`) matching the Inforisen Figma Home frame structure.

### Sections (in order)
- Header (overlay, sticky on scroll, mobile menu, theme toggle)
- Hero
- Growth intro
- Stats
- SMM Panel Services (tabbed)
- How It Works
- Payment Methods (orbit layout)
- Key Features (1)
- Story Behind Inforisen
- Advantages (9 cards)
- Who Can Benefit (accordion)
- Affiliate & Child Panel
- Why Users Choose Us (reviews)
- Key Features (2, duplicated as in Figma)
- Testimonials slider
- Best SMM Panel Provider By Countries
- FAQ accordion
- Blogs
- Payment logo strip
- Footer

## Key implementation details

- **Design tokens**: CSS variables in `src/app/globals.css` (colors, fonts, spacing, radii/shadows via component styles).
- **Typography**: `next/font` loads Geist, Geist Mono, Inter, Poetsen One with CSS variables used across components.
- **Content**: extracted into `src/content/home.ts` to keep JSX presentational.
- **Assets**: curated/optimized assets stored in `public/design/` (WebP/PNG/SVG). Total asset payload kept small (~5 MB).
- **Interactions**:
  - Service tabs switch visible panel content (client component).
  - FAQ and Audience accordions expand/collapse.
  - Testimonial row is horizontally scrollable with arrow controls.
  - Header becomes fixed after scroll; mobile menu opens/closes with Escape/backdrop.
  - Theme toggle switches `data-theme` (dark default; light theme derived). Preference stored in `localStorage`.
  - `#signup` CTAs open an accessible demo dialog (no network request).
- **Accessibility**: semantic landmarks, button/link usage, labels for icon controls, focus-visible styles, accordion `aria-expanded`/region wiring, dialog uses native `<dialog>`.
- **Performance**: Next/Image for raster assets, static prerendered page, no fake remote dependencies.

## Commands run

```bash
npm run lint
npm run build
```

Both pass on the current implementation.