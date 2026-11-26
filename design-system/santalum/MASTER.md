# Santalum: design system (master)

Generated with the `ui-ux-pro-max` skill (`.claude/skills/ui-ux-pro-max`), then narrowed by hand.

```
python3 .claude/skills/ui-ux-pro-max/scripts/search.py "e-commerce luxury handcrafted wood sandalwood artisan natural" --design-system -p "Santalum"
python3 .claude/skills/ui-ux-pro-max/scripts/search.py "organic natural earthy editorial" --domain style
```

The `--design-system` run proposed **Liquid Glass**, a style the skill lists as "best for Apple-platform navigation and system chrome". That doesn't suit a wood store, so the style search was rerun and **Nature Distilled** was chosen. The skill lists it as *best for artisan goods, sustainable products and home decor*, with *muted earthy colours, wood, sand, handmade warmth and subtle grain*. The colour and font results from the first run were kept: *luxury e-commerce, premium dark + gold accent* and *Cormorant / Montserrat*.

## Style: Nature Distilled, editorial

- Photography carries the page. UI chrome stays quiet: thin 1px rules, almost-square corners (2px), no drop shadows except on overlays.
- Neutral warm-stone background so the wood tones in photos stand out.
- One accent (ochre), used for links, sale prices and focus rings only.
- Avoid: rounded pill buttons everywhere, gradient cards, emoji, bright or playful colours, decorative illustration in place of product photos.

## Colour tokens

| Role | Token | Hex | Notes |
| --- | --- | --- | --- |
| Background | `--bg` | `#F6F3EE` | warm stone |
| Surface / card | `--surface` | `#FFFFFF` | |
| Sunken surface | `--sunken` | `#EEE9E1` | image placeholders, summary panel |
| Foreground | `--ink` | `#1C1917` | primary text and the primary button |
| Secondary text | `--ink-2` | `#44403C` | |
| Muted text | `--muted` | `#6B635B` | 5.3:1 on `--bg` |
| Border | `--line` | `#DDD6CC` | |
| Accent / ochre | `--accent` | `#A16207` | links, sale, focus; 4.9:1 on white |
| Success | `--ok` | `#4D5B3A` | stock, confirmation |
| Destructive | `--danger` | `#B42318` | errors |

## Typography

- Headings: **Cormorant** 500, tight leading (1.05–1.15), slightly negative tracking at large sizes.
- Body/UI: **Montserrat** 400/500/600, base 15px on desktop and 16px for form inputs (prevents iOS zoom), line-height 1.6.
- Small caps labels: Montserrat 600, 11–12px, `letter-spacing: .14em`, used sparingly (nav, section labels).

## Layout

- Container max 1240px, 20px gutters on phones.
- Spacing scale: 8 / 16 / 24 / 40 / 64 / 96.
- Product imagery is 4:5. Category and setup tiles are 3:4. The hero is a 50/50 split.

## Interaction (from the skill's priority table)

- Touch targets ≥ 44×44px; icon buttons have `aria-label`s.
- Never hover-only: "Add" on product cards is always visible.
- Visible `:focus-visible` ring (2px ochre).
- Transitions 150–250ms, `ease-out`; everything disabled under `prefers-reduced-motion`.
- Forms: visible labels, errors directly under the field, `inputmode` on numeric inputs.
- No horizontal scroll at 375px; images lazy-load with fixed aspect ratios to avoid layout shift.
