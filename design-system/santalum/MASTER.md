# Santalum: design system (master)

**Design language:** modelled on [unito.shop](https://unito.shop): its type, shapes, components and layout.
**Colours and content:** Santalum's own wood and stone palette, photography and copy.

Measurements were taken from unito.shop's published CSS (Framer export): fonts, sizes, radii and colours. Font and accessibility choices were checked with the `ui-ux-pro-max` skill in `.claude/skills/ui-ux-pro-max`.

## Typography

| Role | Reference (Unito) | Santalum | Why |
| --- | --- | --- | --- |
| Headings & UI | Roobert Medium 500 | **Host Grotesk** 500 | Roobert is a paid font. Host Grotesk was the closest free geometric grotesque in a side-by-side render (`search.py "geometric grotesk quirky medium" --domain google-fonts`). |
| Labels | Azeret Mono 11px, 0.04em tracking | **Azeret Mono** 11px, 0.04em | Same font (free on Google Fonts) |
| Body | 14px | 14px; form inputs 16px to avoid iOS zoom | |

Weights are only 400 and 500 (600 for the wordmark and hero word). Headings sit at 24–28px (section) and 28–34px (product title). Section headings are centred, with a short muted 13px subtitle underneath.

## Shapes

- Image tiles, cards, bands: **14px** radius
- Thumbnails: **6px**; inputs: **8px**; drawer, search and notice card: **24px**
- Every control is a **pill**: nav links, buttons, quantity stepper, option chips, sort, newsletter field
- Dark rounded-square arrow button (36px, 10px radius) inside the white setup chip
- Round dark "+" add button on product tiles

## Colour tokens (Santalum palette mapped onto Unito's roles)

| Unito role | Token | Hex |
| --- | --- | --- |
| Page background `#fafafa` | `--bg` | `#F7F4EF` |
| Header and pill grey `#edece8` | `--tile` / `--pill` | `#ECE6DC` / `#E6DFD3` |
| Build band | `--band` | `#E2DACD` |
| Footer khaki `#c0bdaf` | `--footer` | `#BCAE96` |
| Olive ink `#393c23` | `--ink` | `#2A2118` (walnut) |
| Lime highlight `#f5ff67` | `--highlight` | `#EDD393` (sandal gold) |
| Muted text | `--muted` | `#6E6357` |
| Links and focus | `--accent` | `#8A5A0B` |

## Page anatomy (mirrors the reference)

1. **Header:** wordmark on the left; nav pills, search and wishlist pills, and a round dark basket button on the right.
2. **Hero:** full-width photo with a giant translucent wordmark and a tagline.
3. **Curated setups:** centred carousel with faded neighbours, arrows on the active card, a white chip (icon, name, kind, square arrow) and dot paging.
4. **Full-width lifestyle photos** between sections.
5. **Setup list:** name, description, a mono "Contains" label, and the price.
6. **Build your own:** a big rounded band with square tiles and highlight-pill labels.
7. **Pieces grid**, **001–003 features**, **newsletter "get 10% off"**, closing line.
8. **Footer:** khaki, mark on the left, link columns, Instagram, highlight notice card.

Shop: a small sidebar list (All / Collections / Pieces, then categories) and a 3-column grid of rounded tiles.
Product page: square image with small thumbs; title, price, rule, spec lines, rule, option pills, pill stepper, full-width "Add to cart" pill. "See it in context" and "Build your own" follow.

## Accessibility (from the skill's checklist)

- Touch targets are at least 44px. Small pills get an invisible enlarged hit area via `::after`.
- Add and wishlist controls are always visible, not shown on hover only.
- Visible focus ring; `prefers-reduced-motion` respected.
- Text contrast ≥ 4.5:1 on all backgrounds.
