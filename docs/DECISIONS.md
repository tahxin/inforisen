# Decisions

## Approved defaults (2026-12-10)
- Duplicate "Key Features of Our SMM Panel" block: reproduced twice (matches Figma).
- Theme toggle: functional dark/light toggle (dark default, pixel-locked). Light theme derived from existing tokens.
- Auth CTAs: open an accessible demo signup dialog (no network request).
- FAQ: first answer from Figma; remaining 6 answers written to be consistent with site copy.
- Pixel target: 1920 is the primary reference; 1400px content scales fluidly below 1440.

## Technical
- Stack: Next.js 16.1.5 App Router, React 19, TypeScript, Tailwind v4, next/font.
- ESLint replaced with oxlint (user request). Config: `.oxlintrc.json`.
- Motion: `motion` (Framer Motion) installed; current UI uses CSS-first interactions + client islands for tabs/accordions/slider/dialog.
- Assets: curated from provided export folder + openfig export; optimized to WebP/PNG/SVG where beneficial; large source `.fig`/exports excluded from git.
- No fake external links; CTAs anchor to sections or open demo signup dialog.
- `cacheComponents` and `reactCompiler` kept (existing project config). Page is static/server-first with small client islands.

## Implementation notes / fallbacks
- The openfig temp export was missing several referenced raster assets (blog images, some composite parts, some payment/wallet logos, UK flag source). Where missing, the build uses closest available exported assets or a small generated SVG (UK flag) to keep the page complete and buildable.
- Payment Methods orbit and Payment Strip currently use available brand/logo assets from the export; unavailable local-wallet marks are represented by available approved assets/placeholders and should be replaced with exact exported logos for final pixel QA.
- The page was linted and production-built successfully, but full visual geometry diffing against `spec.json` is still pending.
