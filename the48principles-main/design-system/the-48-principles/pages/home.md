# The 48 Principles — Home page design system (overrides MASTER.md)

MASTER.md is the raw ui-ux-pro-max output. Its **pattern** (Scroll-Triggered Storytelling),
**typography family** (Montserrat + Cormorant) and **motion tier** are kept. Its **light
brutalist palette is rejected**: the brand is permanently black, white and gold. Everything
below is the source of truth for the site and is implemented in `src/styles.css`.

## 1. Creative direction — "The Gilded Ledger"

A luxury publishing house's private edition, not an ebook funnel.

- **Authority** — oversized Montserrat caps, lifted straight from the cover's own typeface.
- **Editorial** — Cormorant italic for the "voice" (asides, emphasis, quotes), hairline rules,
  folio numbers, roman numerals, contents-page lists.
- **Gold is a signal, not a paint.** The cover uses gold exactly once: a single tapered rule
  under "48". The site does the same — gold marks the one thing that matters on each screen
  (a rule, a number, the price, the primary CTA). Never on body text or large fills.
- **Holiday = light, not decoration.** The sale lives only in the offer band, hero badge and
  offer section: a thin "string of lights" (tiny gold bulbs that slowly breathe), a gift-card
  frame with a double hairline, warm gold bokeh behind the book. No red, no green, no snow.

## 2. Colour tokens (oklch, defined in `:root`)

| Token | Value | Use |
|---|---|---|
| `--background` (ink) | `oklch(0.12 0.004 80)` | page background |
| `--ink-2` | `oklch(0.155 0.005 80)` | alternate section band |
| `--card` (ink-3) | `oklch(0.185 0.006 80)` | raised surfaces, book shadow plates |
| `--foreground` (paper) | `oklch(0.96 0.008 85)` | primary text, headlines |
| `--muted-foreground` | `oklch(0.70 0.015 80)` | secondary text (≥ 4.5:1 on ink) |
| `--faint` | `oklch(0.52 0.012 80)` | folios, captions, labels only (large/caps) |
| `--gold` (`--primary`) | `oklch(0.80 0.12 82)` | single accent: rules, numbers, price |
| `--gold-bright` | `oklch(0.90 0.09 90)` | highlight stop of gradients, hover |
| `--gold-deep` | `oklch(0.62 0.11 75)` | gradient shadow stop, borders on gold |
| `--border` | paper @ 12% | hairlines |
| `--border-strong` | paper @ 22% | interactive outlines |
| `--gradient-gold` | deep → bright → gold, 110° | text-gold, CTA, rules |

Interactive states: hover = lift −2px + gold-bright sheen; focus = 2px gold ring with 3px ink
offset (always visible); active = scale .98; disabled not used.

## 3. Typography

| Role | Family | Weight / tracking |
|---|---|---|
| Display (`font-display`) | Montserrat | 800–900, `-0.04em`, uppercase, leading .86 |
| Voice (`font-serif`) | Cormorant Garamond italic | 400–600, `-0.01em` |
| Body (`font-sans`) | Montserrat | 400–500, 16–18px, leading 1.65 |
| Label (`.label`) | Montserrat | 600, 11–12px, `0.28em`, uppercase |

Fluid scale (`clamp`): `--fs-mega` 3.5→12rem · `--fs-h1` 2.75→7.5rem · `--fs-h2` 2.25→5rem ·
`--fs-h3` 1.5→2.5rem · `--fs-lead` 1.125→1.375rem · body 1rem · label .6875rem.
Body text never below 16px; labels are the only small text and are always caps + tracked.

## 4. Layout

- 12-column grid, `--container` 1440px, gutters `clamp(1.25rem, 4vw, 3.5rem)`.
- Spacing scale (spacious, density 2): 4 · 8 · 16 · 24 · 40 · 64 · 96 · 160 · 240px.
- Section rhythm: `--section-y` = `clamp(6rem, 14vw, 13rem)`.
- Editorial composition: asymmetric splits (7/5, 5/7), folio labels (`§ 02 — Positioning`)
  top-left of every section, hairline rule under the folio.
- Breakpoints: 375 (base) · 640 (sm) · 768 (md, tablet) · 1024 (lg, desktop compositions,
  horizontal pin) · 1440 (xl).

## 5. Components

- **Nav** — transparent over hero, ink/blur bar after 40px. Wordmark "THE 48" + gold rule.
  Links with underline-from-left hover, active section tracked by ScrollTrigger.
  Mobile: full-screen ink sheet, large display links, staggered in, focus-trapped, Esc closes.
- **Buttons** — `.btn-gold` (primary, pill, gold gradient, ink text, magnetic on pointer:fine),
  `.btn-ghost` (hairline outline, paper text). Min 48px tall. Every purchase button =
  `<BuyLink>` → PayPal URL, `target=_blank rel=noopener noreferrer`.
- **Folio** — `§ 0N` + section name + hairline.
- **Book** — `<Book3D>`: real cover JPG as the front face, CSS 3D spine + page block,
  pointer tilt (±12°), moving specular sheen. Never re-drawn, never stretched (fixed 832:1296).
- **Ledger rows** — numbered rows separated by hairlines (replaces card grids).
- **Offer frame** — double gold hairline "gift card", string-of-lights top edge.

## 6. Motion

| Token | Value |
|---|---|
| `--ease-out` | `cubic-bezier(.16,1,.3,1)` (GSAP `expo.out`) |
| `--ease-in-out` | `cubic-bezier(.65,0,.35,1)` (GSAP `power3.inOut`) |
| micro | 200ms (hover, focus) |
| ui | 350ms (menus, accordions) |
| reveal | 900–1100ms, stagger 60–90ms |
| hero intro | ≤ 1.8s total, content readable from 0.3s |

Rules: Lenis drives scroll and feeds ScrollTrigger (one scroll system). Max **one** pinned
section (Four Parts, desktop only). Headline line-mask reveals only on ≤ 8-word headlines.
Scroll-scrubbed word highlight for the positioning statement. Parallax ≤ 8% travel.
`prefers-reduced-motion`: Lenis off, no pin, no scrub, everything rendered in final state.
Content is visible without JS (reveals are applied by JS, not by CSS default-hidden).

## 7. Anti-patterns (from MASTER + brief)

Light backgrounds · red/green · snow/cartoons · countdown timers · fake reviews or counts ·
three-column icon grids · rounded card stacks · glass panels · purple/blue gradients ·
emoji icons · gold body text · more than one pinned section.
