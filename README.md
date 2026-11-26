# Santalum — Wood & Sandalwood E-commerce Template

A frontend e-commerce template, branded **Santalum**, for a store selling sandalwood (*Santalum album*) and wood products. The page structure follows [unito.shop](https://unito.shop): product grid, "see it in context" setups, a "build your own" carousel, 001–003 features and a two-column checkout. The visual design was produced with the [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) skill: a *Nature Distilled* editorial style with warm stone and ochre colours and Cormorant + Montserrat type, built around real product photography. See [`design-system/santalum/MASTER.md`](design-system/santalum/MASTER.md) for the tokens and the reasoning.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build to dist/
npm run preview  # serve the production build
```

## Hosted preview

`npm run build:artifact` builds a single-page version (routes kept in memory, relative image paths) to `dist-artifact/santalum.html`, for hosting where real URLs aren't available, such as a claude.ai artifact. For production, deploy the normal `npm run build` output (for example to Vercel or Netlify, with all routes rewritten to `index.html`).

## Features

| Area | What's there |
| --- | --- |
| **Home** | Hero, curated setups list (with "Contains" and bundle price), product grid, "See it in a ritual" scenes, "Build your own" carousel, 001–003 features, tree-to-treasure story, testimonials, 10%-off newsletter, closing CTA |
| **Shop** (`/shop`) | Pieces / Collections views, category filter, max-price slider, sorting, always-visible add buttons, wishlist hearts |
| **Product** (`/product/:slug`) | Gallery with detail crops, option chips (weight, wood, blend), quantity stepper with stock limit, add to basket, wishlist, Specifications/Care/Shipping accordion, related products |
| **Rituals** (`/rituals`, `/rituals/:slug`) | Curated bundles at a discount; adds every piece to the basket in one click |
| **Gift Box** (`/gift-box`) | 3-step configurator: box size and wood, then pieces (slot-limited), then engraving and gift note, with a live box preview and total |
| **Cart drawer** | Slide-in basket, quantity editing, free-shipping progress meter |
| **Search** | Overlay opened from the header or with ⌘/Ctrl + K; live results, Enter opens the top hit |
| **Checkout** (`/checkout`) | Contact, Ship/Pickup toggle, Indian address fields (PIN, state), Standard/Express shipping, UPI/Card/COD payment, validation, discount codes, GST line |
| **Order confirmation**, **Wishlist**, **About/Contact/Policies**, **404** | |

Cart, wishlist, the applied discount code and the last order are saved in `localStorage`.

**Demo discount codes:** `SANTALUM10` (10% off) and `CHANDAN15` (15% off). Free shipping applies over ₹2,500.

## Structure

```
src/
  data/products.ts          catalogue, setups (bundles), prices, discount codes
  context/StoreContext.tsx  cart, wishlist, discounts, drawer/search/toast state
  components/
    Photo.tsx               cover-fit, lazy-loaded product photo
    Layout.tsx              announcement bar, header, footer, cart drawer, search, toast
    Sections.tsx            product card, ritual scenes, build carousel, features, newsletter
    Icons.tsx
  pages/                    Home, Shop, Product, Rituals, GiftBox, Checkout, Misc (About, Wishlist, Confirmation), NotFound
  index.css                 wood theme tokens and all styles
```

Product photos live in `public/images/`. They are Unsplash stand-ins used under the Unsplash License (sources in `public/images/CREDITS.md`); replace them with the store's own photography and update the `image` field in `data/products.ts`.

## Design skill

The `ui-ux-pro-max` skill is vendored in `.claude/skills/ui-ux-pro-max`, so Claude Code picks it up automatically in this repo. Query it directly with:

```bash
python3 .claude/skills/ui-ux-pro-max/scripts/search.py "product card hover" --domain ux
```

## Next steps for production

- Connect a backend or headless commerce platform (Shopify Storefront API, Medusa, Saleor) in place of `data/products.ts`.
- Add a payment gateway (Razorpay or Stripe) at the place-order step in `Checkout.tsx`.
- Add accounts and order history.
