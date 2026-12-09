# Inforisen Landing Page — Implementation Plan

**Goal:** Recreate the Inforisen `Home` Figma frame as a pixel-accurate, fully responsive, animated Next.js landing page, documented, tested, and deployed to Vercel.

**Reference design:** `inforisen frontend task ( intern) (Copy).fig` → frame `1:9521` "Home", 1920 × 18,904 px.
**Figma:** https://www.figma.com/design/NIChZk7n6C3YJSTqZdv4od/inforisen-frontend-tast---intern-?node-id=1-9521
**Deadline:** Fri 11 Dec 2026, 11:59 PM BST. Submit live URL + GitHub repo to `dev@inforisen.com`.

---

## 1. What we are building

One long-form marketing page for an SMM panel, composed of 10 stacked sections plus an overlay header. The design is a dark theme (`#000`), orange (`#FF8A3D` / `#FE6511`), warm off-white (`#F7F2F2`), Geist / Geist Mono / Inter / Poetsen One typography, noise-textured gradient buttons, glass cards, 3D illustration composites, orbit diagrams, glassmorphism, and two accordion systems.

The reference frame is 18,904 px tall. All sections are stacked in a single centered column with a **150 px gap** between top-level sections and a **1400 px content width inside 1920 px (260 px side gutters)**.

### Fidelity target
- **≥ 1440 px viewport:** exact desktop composition, 1400 px content, exact type sizes, colors, radii, shadows, gaps.
- **768–1439 px:** fluid re-composition that preserves proportions and hierarchy.
- **< 768 px:** purpose-built mobile layout (no mobile frame exists in the file).
- Verified with automated DOM geometry checks against the exported `spec.json`, plus visual review by the user.

---

## 2. Extracted design facts (source of truth)

All values below come from the offline `openfig` export of the frame (`spec.json`, `tokens.css`, `styles.css`).

### 2.1 Section map (1920 px reference)

Order in DOM, with measured heights and cumulative top offsets (includes the 150 px inter-section gap):

| # | Section | Height | Top | Key content |
|---|---------|-------:|----:|-------------|
| 1 | Hero + Growth intro + Stats | 2027 | 0 | H1, 2 CTAs, hero composite, 6 stat cards |
| 2 | SMM Panel Services | 1205 | 2177 | 12 platform tabs + showcase panel |
| 3 | How to Use Our SMM Panel | 1150 | 3532 | 5 step cards + world map |
| 4 | Payment Methods | 843 | 4832 | Orbit with 8 payment logos |
| 5 | Advantages group | 6346 | 5825 | 7 sub-sections (see below) |
| 6 | Client Feedback | 732 | 12321 | 4 testimonial cards + progress bar |
| 7 | Countries + FAQ | 2404 | 13203 | 4 country cards + 7-item FAQ |
| 8 | Our Blogs | 928 | 15757 | 3 blog cards |
| 9 | Payments | 790 | 16835 | Pay Station + EPS logo grids |
| 10 | Footer-Dark | 1133 | 17775 | Links, socials, giant wordmark |
| — | Header | 88 | 0 (overlay) | Logo, 6 nav links, Sign Up, toggle |

Section 5 ("Advantages group", 6346 px) contains, in order:

| Sub-section | Height | Top (local) |
|---|---:|---:|
| Key Features (1st) | 914 | 0 |
| Story Behind Inforisen | 705 | 914 |
| The Key Power (9 cards) | 1607 | 1619 |
| Who Can Benefit (accordion) | 932 | 3226 |
| Affiliate & Child Panel | 674 | 4158 |
| Why Users Choose Us (3 review cards) | 600 | 4832 |
| Key Features (2nd — appears twice in the file) | 914 | 5432 |

### 2.2 Design tokens

**Colors**
| Token | Value | Use |
|---|---|---|
| `page-bg` | `#000000` | page background |
| `primary-black` | `#231F20` | tag pills, cards, icon tiles |
| `border` | `#8F542E` | inset card borders |
| `primary-orange` | `#FF8A3D` | accents, stats, card titles |
| `orange-deep` | `#FE6511` | button gradient end, light title |
| `orange-hot` | `#FF7700` | dividers |
| `dark-white` | `#F7F2F2` | headings, primary text |
| `body-text` | `#D2D2D2` | body copy |
| `white` | `#FFFFFF` | logo, icons |
| `surface-4` | `rgba(255,255,255,.04)` | header, icon tiles |
| `surface-5` | `rgba(255,255,255,.05)` | country cards |
| `light-gray` | `#E8EBEE` | payment logo dots |
| `pay-green` | `#0D6B4F` | "Pay With" |
| `light-bg` | `#FFFFFF` | light theme background |
| `light-ink` | `#231F20` | light theme text |

**Gradients**
- CTA: `linear-gradient(180deg,#FF8A3D 0%,#FE6511 100%)` + noise tile + inset `#FFEDDB` glow shadows.
- Feature card A: `linear-gradient(180deg,#010101 20.03%,#FF8A3D 293.36%)`.
- Feature card B (inverse): `linear-gradient(180deg,#FF8A3D -191.26%,#010101 79.61%)`.
- Highlight accordion item: `linear-gradient(105deg,#FF8A3D -10.06%,#C63508 118.94%)`.
- Story band: `linear-gradient(143deg,#231F20 15.3%,#1C1717 76.25%,#FF7700 135.34%)`.
- Divider: `linear-gradient(90deg,transparent,#FF7700 50%,transparent)`.
- Progress: `linear-gradient(91deg,#4BF2B7 0%,#FF8A3D 42%,#FDF5A6 96%)`.
- Affiliate bars: vertical `rgba(255,138,61,.12–.28) → transparent`, 9 bars.
- Glow rings: `rgba(255,138,61,.04 / .05 / .07)`.
- Section fade: `linear-gradient(180deg, rgba(255,138,61,.24) 0%, rgba(255,138,61,0) 100%)`.

**Type scale** (the design really does use Geist Mono for every section H2)
| Role | Font | Weight | Size / line-height |
|---|---|---|---|
| Hero H1 | Poetsen One | 400 | 48 / 1.2 |
| Hero subtext | Geist | 500 | 16 / 1.6 |
| Section H2 | Geist Mono | 500 | 28 / 1.4 |
| Global intro H2 | Inter | 500 | 36 / 47.96 |
| Global intro lead | Inter | 500 | 32 / 1.4 |
| Story/card H3 | Geist | 600 | 20 / 1.5 |
| Step H3 | Geist | 600 | 24 / 1.5 |
| Body | Geist | 500 | 14 / 1.5 |
| Body large | Geist | 500 | 16 / 1.5–1.6 |
| Small body | Geist | 400 | 14 / 1.5 |
| Eyebrow tag | Geist | 600 | 12 / 1.3 |
| Stats | Geist | 600 | 28 / 1.3 |
| Buttons | Geist | 600 | 16 / 1.5 |
| Footer headings | Geist | 600 | 18 / 1.5 |
| Footer links | Geist | 400 | 16 / 1.5 |
| Nav | Geist | 400 | 14 / 1.5 |
| Logo (header) | Inter | 800 | 24 / 1.21 |
| "Pay With" | Geist | 700 | 40 / 1.5 |

**Radii:** 4, 8, 12, 16, 20 px, full pills (`9999px` / 50%).
**Shadows:** CTA inset glow (4 layers), `inset 0 -1px 0 #8F542E` on bordered cards, soft black drop, glass edge ring `0 0 0 1px rgba(143,84,46,.4), 0 0 0 3px #231F20, 0 0 0 4px rgba(143,84,46,.8)`, testimonial card shadow, payment icon neumorphic shadow.
**Recurring motif:** 5 "sparkle" diamonds (10/20/30/20/10 px, 2 px gap, orange) above every section tag.

### 2.3 Copy inventory

All copy is already extracted into `texts.txt` (262 lines). Implementation moves it to `src/content/home.ts` with **exact strings** — including quirks such as "Sound Cloud", "Youtube SMM Channel", "Sunday, 08 Mar 2026", repeated testimonial names, and the duplicated Key Features block. Only leading/trailing whitespace is normalised.

### 2.4 Asset inventory

The export contains 444 files / 190.5 MB: 68 image fills (183.5 MB PNG) + 364 SVGs (7 MB). **None of the originals ship as-is.**

Two asset strategies, combined:
1. **Simple images** (blog photos, card textures, flags, payment logos, icons): copy the referenced file, optimise to WebP/AVIF at 1×/2× display size.
2. **Complex illustration composites** (hero illustration, world map, payment orbit rings, story orbit, country network, affiliate bars/character, review badges, wordmarks): render the **illustration-only node** from the export with Playwright at `deviceScaleFactor: 2`, then flatten to WebP/SVG. All text inside these groups is rebuilt in React (the export has missing fonts, so compositing text would bake in fallback glyphs).

Target: **< 8 MB total shipped assets**, all with width/height to prevent CLS.

---

## 3. Decisions (my calls — correct me if you disagree)

1. **Stack:** keep the starter — Next.js 16.5.1 App Router, React 19.3.1, TypeScript, Tailwind CSS v4 (Turbopack loader), `next/font`. No page-builder or UI kit. Add `motion` (Framer Motion v12) for reveals/accordions/slider, `clsx` + `tailwind-merge`.
2. **First task is the oxlint migration** you asked for (Phase 0).
3. **Interactivity is real, not decorative:** working 12-tab services switcher, both accordions, testimonial drag/auto slider, functional theme toggle, mobile menu, hover/focus states, signup dialog (stretch).
4. **Theme toggle works.** Dark is the default and the pixel-locked theme. A derived light theme comes from the file's existing `Light-*` tokens. If you prefer a visual-only toggle, say so and I'll drop the light theme.
5. **The duplicated "Key Features of Our SMM Panel" block is reproduced twice**, because that is what the Figma contains. If it is an accident in the file, I can render it once.
6. **Responsive design is derived, not copied** (there is no mobile frame). Breakpoints: `≥1440` exact, `1024–1439` fluid desktop, `768–1023` tablet, `<768` mobile.
7. **No fake external links.** CTAs anchor to real sections; auth CTAs open an in-page dialog (stretch) or scroll to the hero signup area.
8. **Deploy to Vercel** (native Next.js, zero config). Netlify is the fallback.
9. **Commit plan + implementation docs** in `docs/`, and keep the 235 MB `.fig` and raw export out of git.

---

## 4. Tech stack and project structure

**Dependencies to add**
```
motion            # Framer Motion v12 (import from "motion/react")
clsx
tailwind-merge
```
**Dev dependencies**
```
oxlint
sharp                 # asset optimisation
playwright            # composite rendering + QA
@pixelmatch/pixelmatch, pngjs   # pixel diffs
@axe-core/playwright  # accessibility audit
```

**Structure**
```
src/
  app/
    layout.tsx                 # fonts, metadata, theme bootstrap
    page.tsx                   # composes sections in order
    globals.css                # tokens, base, utilities, keyframes
  components/
    layout/Header.tsx          # client: scroll state, menu, theme
    layout/MobileMenu.tsx
    layout/Footer.tsx
    sections/Hero.tsx
    sections/GrowthIntro.tsx
    sections/Stats.tsx
    sections/Services.tsx      # client: tabs
    sections/HowItWorks.tsx
    sections/PaymentMethods.tsx
    sections/FeatureGrid.tsx   # rendered twice
    sections/Story.tsx
    sections/Advantages.tsx
    sections/Audience.tsx      # client: accordion
    sections/Affiliate.tsx
    sections/Reviews.tsx
    sections/Testimonials.tsx  # client: slider
    sections/Countries.tsx
    sections/Faq.tsx           # client: accordion
    sections/Blogs.tsx
    sections/PaymentStrip.tsx
    sections/FooterWordmark.tsx
  components/ui/
    Button.tsx, Tag.tsx, Sparkles.tsx, SectionHeading.tsx,
    Accordion.tsx, Reveal.tsx, CountUp.tsx, Orbit.tsx,
    NoiseGlow.tsx, Stars.tsx, SignupDialog.tsx
  content/home.ts               # all copy + data arrays
  content/assets.ts             # generated asset manifest
  lib/cn.ts
  lib/theme.ts
public/design/                  # optimised assets only
scripts/
  build-asset-manifest.mjs
  render-composites.mjs
  optimize-assets.mjs
  verify-geometry.mjs
  verify-visual.mjs
  verify-a11y.mjs
docs/
  PLAN.md                      # this plan, copied in
  DESIGN-SYSTEM.md
  IMPLEMENTATION.md
  DECISIONS.md
  QA.md
  qa/                          # screenshots + diff reports
```

---

## 5. Phase 0 — Tooling and foundations

### Task 0.1 — Migrate ESLint → oxlint (do this first)

**Files:** `package.json`, delete `eslint.config.mjs`, add `.oxlintrc.json`, update `AGENTS.md`/README lint notes.

Steps:
1. `npm uninstall eslint eslint-config-next`
2. `npm install -D oxlint`
3. Run `npx oxlint --help` and confirm the supported plugin list; enable only what the installed version supports.
4. Create `.oxlintrc.json`:
   ```json
   {
     "$schema": "./node_modules/oxlint/configuration_schema.json",
     "plugins": ["react", "react-perf", "nextjs", "jsx-a11y", "import", "typescript", "unicorn"],
     "env": { "browser": true, "es2024": true },
     "categories": { "correctness": "error", "suspicious": "warn", "perf": "warn" },
     "rules": {
       "react/react-in-jsx-scope": "off",
       "nextjs/no-img-element": "off"
     },
     "ignorePatterns": [".next/**", "node_modules/**", "public/**", "docs/qa/**"]
   }
   ```
   (Drop `nextjs` if this oxlint build does not ship it; use `react`, `jsx-a11y`, `import`, `typescript`.)
5. `package.json`: `"lint": "oxlint"`, `"lint:fix": "oxlint --fix"`.
6. Delete `eslint.config.mjs`. Confirm `next build` does not reference ESLint (Next 16 removed the built-in lint step).
7. Acceptance: `npm run lint` exits 0 on the starter; `npm run build` passes.

### Task 0.2 — Read the Next 16 docs before writing UI

Per `AGENTS.md`, this Next version differs from training data. Read, from `node_modules/next/dist/docs/`:
- `app/getting-started/*` (layout/page/server-client boundaries)
- `app/api-reference/config/next-config-js/cacheComponents.md`
- `app/api-reference/config/next-config-js/reactCompiler.md`
- `app/api-reference/components/font.md`
- `app/api-reference/components/image.md`
- `app/api-reference/config/next-config-js/turbopack.md`

Record any surprises in `docs/DECISIONS.md`.

### Task 0.3 — Design tokens + fonts + base styles

**Files:** `src/app/globals.css`, `src/app/layout.tsx`, `next.config.ts`.

- Load fonts with `next/font/google`: `Geist` (400/500/600/700), `Geist_Mono` (500/600), `Inter` (500/700/800), `Poetsen_One` (400). Expose as `--font-geist`, `--font-geist-mono`, `--font-inter`, `--font-display`.
- `globals.css`: `@import "tailwindcss";` then `@theme inline` mapping the palette, fonts, radii, and shadows; base `html { background:#000; color-scheme: dark }`, selection color, scrollbar styling, `:focus-visible` ring, `.container-page { width:min(1400px, calc(100% - 2*var(--gutter))) }` with `--gutter: clamp(20px, calc((100vw - 1400px)/2), 260px)`.
- `next.config.ts`: add `images: { formats: ["image/avif","image/webp"] }`; keep existing flags.

### Task 0.4 — Asset pipeline

**Files:** `scripts/build-asset-manifest.mjs`, `scripts/render-composites.mjs`, `scripts/optimize-assets.mjs`, `src/content/assets.ts`.

1. Parse the export `index.html` for `data-id` → `src`/dimensions; write `asset-manifest.json`.
2. Manual semantic map for ~45 key nodes (node id → slug), e.g. `1:12525 → hero-illustration`, `1:9801 → world-map`, `1:10661 → payment-orbit`, `1:10857 → story-orbit`, `1:11252 → affiliate-illustration`, `1:11627 → country-network`, `1:12492 → footer-wordmark`.
3. Render illustration-only groups from `index.html` with Playwright at 1920 width / DPR 2; crop to node bounds; export WebP (quality 82–88).
4. Optimise simple images: max 2× CSS size, WebP + AVIF, strip metadata; keep the 1024 px noise tile as PNG for `repeat`.
5. Compose wordmark SVGs from the per-letter SVG files (letter paths are already positioned) into `footer-wordmark.svg` and `logo-wordmark.svg`.
6. Emit `src/content/assets.ts` with typed `{ src, width, height, alt }`, and a size report. Fail the script above 8 MB.
7. Acceptance: `public/design` < 8 MB; every image has intrinsic dimensions; no 10 MB+ files.

---

## 6. Phase 1 — Layout shell

### Task 1.1 — Header

**Files:** `components/layout/Header.tsx`, `MobileMenu.tsx`, `ui/Button.tsx`.

- Overlay at `top:0; left:0; width:100%`; `padding: 28px var(--gutter)` on ≥1024, height ~88. Background `rgba(255,255,255,.04)`, `backdrop-filter: blur(12px)`.
- Left: "Inforisen" — Inter 800 24/1.21, white. Right: nav gap 36, Geist 400 14, `#F7F2F2`; "Sign Up" with lock icon; theme toggle (62×32 pill, 28 px knob, image texture) — Figma's only interaction node, implemented as a real switch.
- Static at top → fixed with a subtle bottom border + stronger blur after 24 px scroll. No layout shift (header is absolute initially).
- `<1024`: hide nav + sign-up, show 44 px menu button (custom 2-line icon), open `MobileMenu` drawer (focus trap, Esc, body scroll lock, staggered links).
- Accessibility: `<header>`, `<nav aria-label="Primary">`, toggle `role="switch"`, `aria-checked`, menu `aria-expanded/controls`.

### Task 1.2 — Page composition + section primitives

**Files:** `src/app/page.tsx`, `components/ui/SectionHeading.tsx`, `Tag.tsx`, `Sparkles.tsx`, `Reveal.tsx`.

- `page.tsx` renders sections in the exact order. Every section is its own file; the page stays readable.
- `SectionHeading`: sparkle motif + tag pill + H2 (Geist Mono 28/1.4) + optional paragraph; `align="center" | "left"`; max-widths 885/619/675 px as measured.
- `Reveal`: Framer Motion wrapper, `opacity 0→1`, `y 24→0`, 0.6 s, `cubic-bezier(.22,1,.36,1)`, 80 ms stagger, `once: true`, disabled under `prefers-reduced-motion`.
- Base section: `position: relative; display: flex; flex-direction: column; gap: 60px; padding-block: ...; width: 100%`, inner `.container-page`.

---

## 7. Phase 2 — Hero block (2027 px)

### 2.1 Hero (960 px)
**Files:** `sections/Hero.tsx`, `ui/Button.tsx`, `ui/Stars.tsx`.

- Section: `min-height:960px; padding:96px var(--gutter)`; two-column container 1400, `gap:16`, `align-items:center`.
- Left column 654 px: tag (198×~28, pad 6/16, radius 8) → H1 48/1.2 (Poetsen One, max 174 px per line reference; actual width 654) → subtext 577 px (16/1.6, two paragraphs, 8 gap) → CTA row 418 px, gap 12: primary "Sign In" (206×56, gradient, lock) + secondary "Create An Account" (200×56, noise + gold outline).
- Right: hero composite 730×754, absolutely positioned inside a relative frame; float animation (6 s ease-in-out), pointer parallax ≤ 8 px. Social icon panel (542×128) and the "Inforisen" badge are rebuilt in HTML/SVG, not baked.
- Background: full-bleed 1920×960 masked image (hero bg) behind the section; `object-fit: cover`, gradient overlay to black at the bottom.
- Entrance: H1/tag/subtext/CTAs staggered 90 ms; image scale 0.96→1 + fade.
- Sticky mobile CTA omitted (not in design).

### 2.2 Growth intro (395 px)
- `padding:80px var(--gutter)`, row, `gap: clamp(48px, 12vw, 231px)`, two columns.
- Left 585 px: tag + H2 36/47.96 orange + lead 32/1.4 off-white.
- Right 584 px: paragraph 16/1.5 + "Get In Touch" primary CTA.
- 8 orange stars scattered behind (sizes 14–56), `twinkle` 4–7 s, reduced-motion off.

### 2.3 Stats (672 px, 6 cards)
- `padding: 0 var(--gutter) 20px`; decorative 723 px star SVG at both edges.
- Two rows: 4 cards + 2 centered cards; cards 327×186, gap 31, `card` surface with subtle radial highlight and 1 px inner border.
- Icon 50 px, label 14/1.5, value 28/1.3 orange. `CountUp` on view (0→value, 1.4 s, easeOut), preserving commas.
- CTA "Starting Prices" 280×56, centered, 60 px below.

---

## 8. Phase 3 — SMM Panel Services (1205 px)

**Files:** `sections/Services.tsx`, `content/home.ts`.

- Outer 1920 section, centered inner 1400, `gap:80`; gradient hairline top and bottom (1 px).
- Heading block centered, max 885; paragraph 800.
- **Tabs:** two rows — 6 × 220×56, then 7 × 186×56 (Telegram, Spotify, Sound Cloud, Threads, Discord, Traffic, Shopee). Each tab: 24 px platform icon + 16/1.5 label, noise background, 1 px gold outline, radius 12. Active tab: orange gradient + glow, icon slightly raised. Keyboard: roving tabindex, ArrowLeft/Right/Home/End, `role="tablist"`.
- **Showcase panel** 1400×499, radius 20: left illustration 580×488 (flattened composite) + right text 600 wide at x=660: H3 24/1.5 orange, paragraph 16/1.5, secondary button "Our Facebook Service".
- Selecting a tab swaps the panel with a 220 ms crossfade/slide; content for all 12 platforms is written from the same service template (title `Best SMM Panel for {platform}`, one paragraph, CTA `Our {platform} Service`). Default = Facebook, matching the design.
- CTA "View More Services & Prices" centered, 298×56.
- Mobile: tab rows become a horizontal scroll strip with edge fades and snap; panel stacks illustration (aspect 580/488) over text.

---

## 9. Phase 4 — How to Use (1150 px)

**Files:** `sections/HowItWorks.tsx`.

- Outer 1400, `gap:60`, centered; world-map composite behind (mirrored copy on the left as in the file), masked to fade at edges.
- Heading: sparkle + tag + H2 675 wide ("Want to start placing orders…") in Geist Mono.
- **5 step cards** in a wrap grid: 654×234, gap 60 (2 per row, last alone), `padding:32px 40px`, `#231F20`, radius 20, 24 gap.
  - Step index chip 32×32 at the card's top-right: gradient orange, radius 4, white 4 px digit.
  - H3 24, body 14/1.5; link text 16 (orange or off-white per card), with lock icon where the file has one.
  - Hover: lift 4 px, orange inner border glow, chip rotates 6°.
  - Reveal stagger 90 ms.
- CTA "Get Started" 170×56 centered.
- Mobile: single column, padding 24/28, chip stays top-right.

---

## 10. Phase 5 — Payment Methods (843 px)

**Files:** `sections/PaymentMethods.tsx`, `ui/Orbit.tsx`.

- 1400 wide, `gap:32`; heading block 885 (left-aligned per file), paragraph 14/1.5, CTA "Create An Account".
- Orbit visual 1400×484: 3 dashed concentric ellipse SVGs + 8 white dots at measured coordinates + 8 logo tiles 80×80 (`#E8EBEE` circle, neumorphic shadow, 50–60 px logo) at the measured positions (Nexus Pay, UnionPay, Mastercard, Amex, Visa, Upay, bKash, Nagad).
- Motion: entire orbit rotates 0.6°/s (very slow), tiles counter-rotate so logos stay upright; hover pauses rotation and lifts the tile. Reduced motion: static.
- Mobile: orbit scales to 100% width but crops gracefully; fallback = 4×2 logo grid below 640 px.

---

## 11. Phase 6 — Advantages group (6346 px)

### 6.1 Key Features (×2)
**Files:** `sections/FeatureGrid.tsx`.

- Heading centered 885, tag + H2 + paragraph.
- 3 cards, 446 wide, gap 31, padding 32, radius 20, alternating gradient A/B/A (row 1), B/A/B (row 2 for the 9-card version). The feature version has 3 cards only.
- Each card: 80×80 icon tile (`rgba(255,255,255,.04)`, radius 12/16) with a 36–56 px 3D icon, then title 20/1.5 orange, body 14/1.5.
- Hover: cursor-following radial spotlight (CSS vars), title shifts to off-white, card lifts 3 px.
- Below: 3-dot slider indicator (106 px) — static indication of the 3 cards; clicking dots scrolls/highlights the matching card on mobile.
- The second instance is the same component with the same content (see Decision 5).

### 6.2 Story (705 px)
- Full-bleed diagonal gradient band; inner 1400, two columns `gap:241`.
- Left 520: tag, H2 28, 3 paragraphs with 8 px gaps, CTA "Sign Up for Free" with lock.
- Right 639×580: orbit composite — 4 concentric orange rings + 348 px bitcoin glyph + 2 hand-drawn arrows. Rotate rings slowly in opposite directions; arrows fade in on view.
- Mobile: illustration above text, rings scale 0.7.

### 6.3 The Key Power (1607 px)
- Full-bleed background with a large radial orange glow; inner 1400, `gap:60`.
- Heading 885 left; **9 cards in a 3×3 grid**, 446×370/391, gap 31, padding 32, alternating gradient A/B per checkerboard.
- Card order (exact): High-Quality Engagements, Wide Range of Services, User-Friendly Dashboard, Cost-Effective SMM Services (From $0.01), 10+ methods Payment Systems, Orders start in 1 minute, Avg response under 5 minutes (24/7 Support), Refund Opportunity, Country-Specific Services.
- Hover spotlight + icon parallax; CTA "Buy Now" 148×56 centered.
- Tablet 2 columns, mobile 1.

### 6.4 Who Can Benefit (932 px)
- Two columns: left 520 (tag, H2 28, paragraph, CTA "Don't Wait"), right 685 accordion, `justify-content: space-between`, gap 195.
- 6 items: first open with orange gradient background and white text; others transparent with an orange 28×28 icon button (plus icon rotates to × when open).
- Accordion: one open at a time, height animation 320 ms, `aria-expanded`, `aria-controls`, keyboard support.
- Mobile: stacked, gap 40.

### 6.5 Affiliate (674 px)
- Background: 9 vertical fading bars on the right (positions/heights from the file), plus a 3D character + panel icon + network icon composite (557×586) on the right.
- Left 520: tag, H2 28 orange, 2 paragraphs, CTA "Sign Up for Free".
- Bars animate in with scaleY 0→1 stagger on view (once); reduced motion static.
- Mobile: illustration below, bars hidden or at 30% opacity.

### 6.6 Why Users Choose Us (600 px)
- Full-bleed gradient background; centered heading (no body copy in the file).
- 3 review cards 447×245, gap 30: Google (5 stars), Trustpilot-style, Facebook. Textured dark background, radius 20, brand marks composed from SVG.
- Hover: sheen sweep + scale 1.02.

### 6.7 Key Features (second instance)
- Same component; see Decision 5.

---

## 12. Phase 7 — Client Feedback (732 px)

**Files:** `sections/Testimonials.tsx`.

- 1920 full-bleed; heading left 885, H2, paragraph.
- 4 cards 510×362, gap 30, centered, overflowing both edges (total 2130 px). Visible area ≈ 2.6 cards at 1920, matching the design.
- Card: dark surface, 12 gap, quote 14/1.5 `#D2D2D2`, divider, avatar + name 16 orange + role 14.
- Slider: horizontal scroll-snap track, drag with pointer capture, wheel horizontal, prev/next keyboard on focus. Auto-advance every 6 s while in view, paused on hover/focus/drag.
- Progress bar 1400×20: track `rgba(140,140,140,.25)` radius full; filled segment 480 px gradient; 5 tick lines; 20 px knob; width reflects scroll progress.
- Mobile: cards 86vw, one per view.

---

## 13. Phase 8 — Countries + FAQ (2404 px)

### 8.1 Countries (1515 px)
**Files:** `sections/Countries.tsx`.

- Background: 1920×1515 inline SVG dot/line pattern extracted from the file.
- Heading centered 885 at y=80.
- Collage: left cards at (260, 377) and (260, 745); right cards at (1063, 561) and (1063, 929); center network graphic 518×802 at (701, 353); wide summary card 824×180 at (516, 1235) with 4 flag chips.
- Cards 597×202, 40 px padding, `rgba(255,255,255,.05)`, asymmetric radii (paired tabs pointing to the network), 20/1.5 orange title, 14/1.5 body, 1 px border.
- Network: 4 hollow nodes 180×248 connected by a vertical line + cross-lines, 4 orange dots 24 px. Animate the dots travelling the line (8 s loop, staggered).
- Tablet: center graphic between 2×2 cards; mobile: stacked cards, network replaced by a slim divider to avoid clutter.
- Acceptance: all 4 countries + summary copy render, no clipping.

### 8.2 FAQ (889 px)
- Full-bleed neon-chair background image (darkened 70%).
- Two columns: left 520 (tag, H2 28, paragraph, CTA "Contact Us"), right 685, gap 195.
- 7 items: first open by default, 24/32 padding, radius 16; open item uses the orange gradient + shadow; closed items transparent with 1 px bottom hairline.
- 20/1.5 questions, 14/1.5 answer (first item is the only answer present in the file). Provide answers for the remaining six (short, consistent with the site copy) — flagged in `docs/DECISIONS.md`.
- Icon buttons 28×28: off-white for open, orange for closed.
- Full keyboard + ARIA accordion semantics.
- Mobile: stacked.

---

## 14. Phase 9 — Blogs, Payments, Footer

### 9.1 Blogs (928 px)
- 1400, heading left 619, 3 cards 446 wide, gap 31, vertical gap 24.
- Card: image 446×326 radius 16 (hover zoom 1.04 + orange tint), date 14 orange, title 20/1.5 (2–3 lines), excerpt 14/1.5 3 lines clamped, "Read More" 16 orange + arrow (arrow slides on hover).
- CTA "View Our All Blog Post" 252×56 centered.
- Mobile: horizontal snap carousel or stacked (stacked preferred; simpler, no clipping).

### 9.2 Payments (790 px)
- 1400, `gap:150`.
- Two panels:
  - **Pay Station**: no card background in the file (transparent), 40 px padding, two rows of 8 × ~155×100 logo tiles, gap 12, radius 12, black tiles with a subtle texture; "Verified by" badge 210×87 overlapping top-left at (-120, -62) — implement inline within the panel's relative wrapper, not clipped.
  - **EPS**: black card 40 px padding radius 20, two rows of 7 logos, plus the "Pay With" green 40 px label + a 200×108 vector badge.
- On mobile: rows become 4-column grid (or 8-per-row horizontal scroll on ≥640); badges re-position inside the panel.
- Hover: tile border turns orange, logo scales 1.06.

### 9.3 Footer (1133 px)
**Files:** `layout/Footer.tsx`, `sections/FooterWordmark.tsx`.

- `padding:120px 0`, inner 1400, `gap:48`.
- Top container (147 px, bottom border): logo wordmark 275×48, blurb 480 px, "Follow Us On Social Media" 18 orange, 6 × 40×40 social tiles (radius 8, `#231F20`), bottom padding 24 + inset hairline.
- Footer columns: Address/Email (254), Quick Links, Help, Our Services, Service Area — headings 18 orange, links 16 body, 14 gap.
- Copyright row: 14/1.5 text + Privacy Policy / Terms & Conditions.
- Giant ghost wordmark 1094.92×190.84 centered at the bottom, plus 6 glass strips 40 px tall (`rgba(255,255,255,.04)` + inset highlight) overlapping it. Wordmark uses a subtle top-to-bottom fade; glass strips drift 8 px on scroll (parallax, reduced-motion off).
- 1920×1133 flare background (radial orange glow) behind everything.
- Mobile: columns 2×2, wordmark clipped to width with `overflow:hidden`, copyright stacked.

---

## 15. Phase 10 — Motion, theme, polish

### Motion map
| Element | Trigger | Effect | Duration / easing |
|---|---|---|---|
| Header | scroll | blur/border strengthen | 200 ms |
| Section heading | in view | fade + rise | 600 ms / `.22,1,.36,1` |
| Cards | in view | stagger 80–90 ms | 600 ms |
| Stats | in view | count up | 1400 ms / easeOut |
| Hero illustration | pointer | parallax ≤ 8 px | spring |
| Orbit | always | 0.6°/s rotation | linear |
| Stars | always | twinkle | 4–7 s |
| Accordions | click | height + icon rotate | 320 ms |
| Tabs | click | panel crossfade/slide | 220 ms |
| Testimonials | scroll/time | snap + progress | 600 ms |
| Feature cards | hover | spotlight + lift | 180 ms |
| Buttons | hover/active | lift 2 px / scale .98 | 160 ms |
| Theme switch | click | colors crossfade | 300 ms |

- All non-essential motion gated behind `prefers-reduced-motion: no-preference`.
- Use `LazyMotion` + `domAnimation` to keep the motion bundle small; `m` components only where needed.
- No motion on `width/height/top/left` except accordions (controlled height) and progress.

### Theme
- `data-theme="dark" | "light"` on `<html>`, default dark, stored in `localStorage`, system preference only on first visit (optional).
- Inline bootstrap script in `<head>` prevents flash.
- Light mapping: `--bg:#fff`, `--surface:#F7F2F2`, `--ink:#231F20`, `--body:#4A4444`, `--accent:#FE6511`, `--border:rgba(35,31,32,.12)`; section background images get a white overlay at 92% and reduced opacity.
- Header toggle: 62×32, knob 28, animated translate; `role="switch"`.

### Signup dialog (stretch)
- Accessible `<dialog>`-style modal with the CTA gradient, email/password fields, submit → success state. Triggered by Sign In / Sign Up / Create An Account / Get Started.
- Focus trap, Esc, restore focus. No network request.

---

## 16. Responsive matrix

| Area | ≥1440 | 1024–1439 | 768–1023 | <768 |
|---|---|---|---|---|
| Container | 1400 + 260 gutters | 1400 fluid, 20+ gutters | 100% − 48 | 100% − 40 |
| Section gap | 150 | `clamp(96px,10vw,150px)` | 88 | 64 |
| Header | full | full | burger | burger |
| Hero | 2 col, image 730 | 2 col, image 46vw | stacked, image first? no — text then image | stacked, image 90vw |
| H1 | 48 | 48 | 44 | 34–38 |
| H2 | 28 | 28 | 26 | 22 |
| Stats | 4+2 | 3+3 | 2×3 | 1 col |
| Services tabs | 6+7 rows | 6+7, scroll | scroll | 2 scroll rows |
| Steps | 2 per row | 2 per row | 2 | 1 |
| Feature grids | 3×3 | 3×3 | 2 col | 1 |
| Story/Accordion/FAQ | 2 col | 2 col | stacked | stacked |
| Testimonials | 2.6 cards | 2.2 | 1.8 | 1 |
| Countries collage | staggered collage | collage scaled | 2×2 + network | stacked, network hidden |
| Blogs | 3 | 3 | 2 + 1 | 1 |
| Payments | 8 per row | 8 | 4×4 | 4×4 |
| Footer columns | 5 | 5 | 3+2 | 2 |

Rules:
- Use `clamp()` for type/spacing, not transform scaling.
- Never hide functional content; decorative composites may simplify.
- Touch targets ≥ 44 px on mobile.
- Test 320, 375, 414, 768, 834, 1024, 1280, 1440, 1512, 1920, 2560.

---

## 17. Accessibility, performance, SEO

**A11y**
- Landmarks: header/nav/main/footer; one `h1`; ordered heading levels.
- Skip link.
- Visible focus ring (2 px `#FF8A3D`, 2 px offset) on every interactive element.
- Tabs, accordions, slider, switch, and menu follow WAI-ARIA patterns.
- All decorative images `alt=""`; content images descriptive alt from node names.
- Contrast check: `#D2D2D2`/`#000` ≈ 12:1; `#FF8A3D`/`#000` ≈ 8.6:1; check orange on `#231F20`.
- `axe-core` run must report 0 serious/critical.

**Performance**
- Fonts self-hosted via `next/font`, `display: swap`, subset latin.
- Hero image `priority`; everything below the fold `loading="lazy"`, `decoding="async"`.
- AVIF/WebP, responsive `sizes`, explicit dimensions.
- Motion `LazyMotion`; client islands only where needed (tabs, accordions, slider, header, reveal wrappers).
- Budget: LCP < 2.5 s, CLS < 0.05, initial JS < 200 KB gzip (excluding React/Next baseline).
- Long page: split heavy sections into client islands; avoid one giant client component.

**SEO**
- Metadata: title "Inforisen — World's #1 SMM Panel", description from the hero, canonical, OG/Twitter cards using a hero crop.
- `lang="en"`, semantic headings, `sitemap.ts`, `robots.ts`, favicon from the logo mark.
- No `noindex` on production.

---

## 18. Documentation deliverables

Commit after implementation (and keep updated):
1. `README.md` — what it is, stack, scripts, structure, deployed URL, screenshots, credits.
2. `docs/PLAN.md` — this plan.
3. `docs/DESIGN-SYSTEM.md` — tokens, type scale, spacing, component inventory, asset map.
4. `docs/IMPLEMENTATION.md` — section-by-section build notes, responsive matrix, animation map, differences from Figma.
5. `docs/DECISIONS.md` — ADR-style: Next 16 flags, oxlint, motion, asset strategy, duplicate section, light theme, placeholder FAQ answers, link policy.
6. `docs/QA.md` — geometry report, pixel-diff scores, axe results, Lighthouse/performance numbers, browser matrix, known limitations.
7. `docs/qa/*.png` — screenshots at 1920/1440/1024/768/390 and diff heatmaps (referenced, not necessarily committed if large — link instead).

---

## 19. QA and pixel verification

Because the design source is numeric, verify numerically first:

1. **Geometry check** (`scripts/verify-geometry.mjs`)
   - Launch the production build at 1920×1080.
   - For ~40 key elements tagged `data-qa` (section roots, headings, cards, buttons), compare `getBoundingClientRect()` + scroll offsets against `spec.json` boxes.
   - Assert width/height/top within **±2 px**, font-size/weight/color/radius exact.
   - Output a table to `docs/qa/geometry.md`; exit non-zero on failures.
2. **Visual diff** (`scripts/verify-visual.mjs`)
   - Full-page screenshot at 1920 (deviceScaleFactor 1), scaled against the provided `Home.png` composite (3329×32768 → 1920×18904) and/or the export render.
   - `pixelmatch` per section; record % diff; produce heatmaps.
   - Target < 8% global diff including font rasterisation differences; investigate any section > 15%.
3. **Responsive check** — screenshots at 320/375/768/1024/1440/1920/2560; assert no horizontal overflow (`scrollWidth <= clientWidth + 1`), no overlapping text, tap targets ≥ 44 px.
4. **A11y check** — `@axe-core/playwright` on the full page; 0 serious/critical; manual keyboard pass through header, tabs, both accordions, slider, toggle.
5. **Motion check** — emulate `prefers-reduced-motion: reduce`; confirm all non-essential animation stops; no layout jump when content reveals.
6. **Build check** — `npm run lint`, `npm run build`, `npm start`; verify no hydration warnings in the console.
7. **Browser pass** — Chrome, Edge, Firefox, Safari (via Playwright WebKit). Report any differences.

Acceptance gate: all of the above pass, and the user visually approves the 1920 and mobile screenshots.

---

## 20. Deployment and submission

1. `git init` state check → create branch `feat/landing-page`; ensure `.gitignore` excludes `.fig`, `openfig-*`, `docs/qa/*.png` if > 5 MB, `node_modules`, `.next`.
2. Push to GitHub (public repo, sensible name `inforisen-landing`).
3. Vercel:
   - Import repo, framework auto-detected, build `next build`, output default, Node 22.
   - Add the production domain (`*.vercel.app`).
   - Verify `https://…/` returns 200, images/fonts load, no console errors.
   - Optional: Netlify config as backup (`@netlify/plugin-nextjs`).
4. Fill `README.md` with the live URL and repo URL.
5. Final pass on the deployed URL (not just local): geometry spot-check, mobile, motion, a11y.
6. Email `dev@inforisen.com` with:
   - Live URL
   - GitHub repo URL
   - One-paragraph note on approach (Next.js 16, Tailwind v4, Framer Motion, oxlint, asset pipeline, pixel-verification).
   - Send before **Fri 11 Dec 2026, 11:59 PM BST**.

---

## 21. Execution order and time budget

| Phase | Deliverable | Est. |
|---|---|---|
| 0 | oxlint, docs read, tokens/fonts, asset pipeline | 0.5 day |
| 1 | Header, shell, section primitives | 0.5 day |
| 2 | Hero + growth + stats | 0.5 day |
| 3 | Services tabs | 0.5 day |
| 4–5 | How it works + payment orbit | 0.5 day |
| 6 | Advantages group (7 sub-sections) | 1.5 days |
| 7–8 | Testimonials, countries, FAQ | 1 day |
| 9 | Blogs, payments, footer | 0.75 day |
| 10 | Motion, theme, dialog, polish | 0.5 day |
| 11 | Responsive pass | 0.5 day |
| 12 | QA, docs, deploy, submission | 0.5 day |

Build commits in phase order. Each phase ends with `npm run lint`, `npm run build`, and a screenshot.

---

## 22. Risks and mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| No mobile/tablet frame | Inconsistent responsiveness | Documented breakpoint matrix; user approves the 390/768 screenshots before polish. |
| 190 MB of source assets | Slow builds, repo bloat, Vercel limits | Playwright composites + WebP/AVIF pipeline; hard 8 MB budget; `.fig` and raw export excluded. |
| Missing fonts in the export | Baked-in fallback text in composites | Only composite illustration-only nodes; all text is rebuilt with `next/font`. |
| Complex vector groups (wordmarks, orbit, map) | Fidelity loss | Compose SVGs from per-node paths; fall back to 2× WebP composites. |
| Figma layout quirks (mirrored world map, 1400-wide sections, duplicate block) | Wrong interpretation | Verify against `spec.json` boxes; document intentional deviations. |
| Next 16 breaking changes (`cacheComponents`, React Compiler) | Build/runtime errors | Read `node_modules/next/dist/docs/` first; keep the page static; minimal client boundaries. |
| Font rasterisation differences | Pixel-diff noise | Geometry checks are the gate; visual diff is a signal; user sign-off. |
| Time (deadline Dec 11) | Missing submission | Core page first; light theme/dialog are stretch; deploy by Dec 10. |

---

## 23. Definition of done

- [ ] oxlint replaces ESLint; `npm run lint` is clean.
- [ ] All 10 sections + header + footer match the reference at 1920 within ±2 px on measured boxes.
- [ ] Exact colors, fonts, weights, sizes, radii, shadows, gradients, and copy.
- [ ] Fully responsive at 320/375/768/1024/1440/1920 with no overflow or clipping.
- [ ] Working tabs, accordions, slider, theme toggle, mobile menu; hover/focus states throughout.
- [ ] Reduced-motion support; keyboard accessible; axe 0 serious/critical.
- [ ] Assets < 8 MB total; LCP < 2.5 s; no CLS.
- [ ] Docs (README, PLAN, DESIGN-SYSTEM, IMPLEMENTATION, DECISIONS, QA) committed.
- [ ] Deployed to Vercel; live URL + repo emailed before the deadline.

---

## 24. Open questions for you

1. **Duplicate Key Features section** — reproduce it twice (current plan) or once?
2. **Theme toggle** — functional light theme (current plan) or visual-only switch?
3. **Auth CTAs** — open a demo signup dialog (current plan, stretch) or just anchor to a section?
4. **FAQ answers** — the file only contains the first answer. Write six short answers (current plan) or repeat placeholder text?
5. **Pixel target** — is 1920 the judging viewport, or should I prioritise 1440/1512 first (the most common laptop widths)?

Reply with answers/corrections and I'll lock the plan before implementation. If you're happy with everything, say "approved" and switch me out of Plan mode to start with the oxlint migration.
