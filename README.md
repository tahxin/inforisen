# Inforisen Landing Page (Intern Task)

Pixel-accurate, responsive recreation of the provided Figma **Home** frame (`1:9521`, 1920×18904) built with Next.js.

## Stack

- Next.js 16.1.5 (App Router) + React 19
- TypeScript
- Tailwind CSS v4
- `motion` (Framer Motion) for reveal/interaction-ready motion
- `next/font` (Geist, Geist Mono, Inter, Poetsen One)
- Linting: `oxlint` (ESLint replaced per task request)

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Scripts

```bash
npm run dev      # start dev server
npm run build    # production build
npm run start    # run production build
npm run lint     # oxlint
npm run lint:fix # oxlint --fix
```

## Project structure

```text
src/
  app/                 # layout, page, global styles/tokens
  components/
    layout/            # Header, Footer
    sections/          # page sections in Figma order
    ui/                # shared UI primitives (Button, SectionHeading, etc.)
  content/home.ts      # extracted copy/content data
  lib/cn.ts
public/design/         # optimized design assets used by the page
docs/                  # plan, decisions, implementation, QA notes
```

## Design source

- Figma: https://www.figma.com/design/NIChZk7n6C3YJSTqZdv4od/inforisen-frontend-tast---intern-?node-id=1-9521
- Local source file (not committed): `inforisen frontend task ( intern) (Copy).fig`
- Extracted reference used during implementation: `openfig-home` export (`spec.json`, tokens/text/assets)

## Notes

- The Figma file contains a desktop Home frame only; tablet/mobile layouts are responsive adaptations that preserve the same visual system.
- CTAs do not use fake external links. `#signup` actions open a local demo signup dialog (no network request).
- The duplicated “Key Features of Our SMM Panel” block is intentionally rendered twice to match the Figma frame.
- Large source artifacts (`*.fig`, raw export folders) are excluded from git.