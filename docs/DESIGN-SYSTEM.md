# Design System (from Figma)

Source: Figma `Home` frame `1:9521` (1920×18904), plus extracted openfig tokens/spec.

## Colors

| Token | Value | Usage |
|---|---|---|
| `--page-bg` | `#000000` | page background |
| `--primary-black` | `#231F20` | dark surfaces/cards |
| `--border-color` | `#8F542E` | warm border accent |
| `--primary` | `#FF8A3D` | primary orange |
| `--primary-deep` | `#FE6511` | gradient end / emphasis |
| `--dark-white` | `#F7F2F2` | primary text on dark |
| `--body-text` | `#D2D2D2` | body text |
| `--light-gray` | `#E8EBEE` | UI dots/details |

## Typography

| Role | Font | Weight/Size/Line-height |
|---|---|---|
| Hero H1 | Poetsen One | 400 / 48px / 1.2 |
| Section titles | Geist Mono | 500 / 28px / 1.4 |
| Global growth lead | Inter | 500 / 36px / 1.33 |
| Global growth kicker | Inter | 500 / 32px / 1.4 |
| Card titles | Geist | 600 / 20-24px |
| Body | Geist | 400-500 / 14-16px / 1.5-1.7 |
| Nav / labels | Geist / Inter | 400-800 |

## Layout

- Desktop reference width: 1920px
- Content width: 1400px
- Main horizontal gutters: 260px (desktop reference)
- Section vertical rhythm: 150px (`--section-gap`) on desktop, reduced on smaller screens

## Core UI patterns

- **Eyebrow tag**: small orange label on dark pill + sparkle diamonds above.
- **Primary CTA**: orange gradient, warm glow/inset highlight, noise texture.
- **Secondary CTA**: transparent/noise style with light border.
- **Cards**: dark gradients/surfaces, warm border (`#8F542E`), 8-12px radii.
- **Accordion (open)**: orange gradient highlight, white text, icon toggle.
- **Dividers/progress**: orange/gradient lines.

## Responsive behavior

- `>=1440px`: desktop composition aligned to 1400px content column.
- `1024-1439px`: fluid grid collapse (2/1 columns where needed).
- `768-1023px`: tablet stacking and resized typography/spacing.
- `<768px`: mobile single-column layout, stacked CTAs, horizontal testimonial scroll.