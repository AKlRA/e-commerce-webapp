# Santalum — Wood & Sandalwood E-commerce Template

A frontend e-commerce template, branded **Santalum**, for a store selling sandalwood (*Santalum album*) and wood products. The layout and flows follow [unito.shop](https://unito.shop): soft pill navigation, minimal product tiles, "see it in context" setups, a "build your own" carousel, a two-column checkout and an announcement card. The theme is fixed to wood: parchment, sandalwood, walnut and turmeric tones, Fraunces + Manrope type, and wood-grain textures.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build to dist/
npm run preview  # serve the production build
```

## Features

| Area | What's there |
| --- | --- |
| **Home** | Hero, curated setups list (with "Contains" and bundle price), product grid, "See it in a ritual" scenes, "Build your own" carousel, 001–003 features, tree-to-treasure story, testimonials, 10%-off newsletter, closing CTA |
| **Shop** (`/shop`) | All / Collections / Pieces views, category filter, max-price slider, text filter, sorting, quick add, wood-colour swatches, wishlist hearts |
| **Product** (`/product/:slug`) | Gallery with thumbnails and variant views, specs, option chips (weight, wood, blend), quantity stepper with stock limit, add to basket, wishlist, Details/Care/Shipping tabs, related products |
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
    ProductArt.tsx          SVG illustrations for every product (tinted per wood variant)
    Layout.tsx              header, footer, announcement card, cart drawer, search, toast
    Sections.tsx            product card, ritual scenes, build carousel, features, newsletter
    Icons.tsx
  pages/                    Home, Shop, Product, Rituals, GiftBox, Checkout, Misc (About, Wishlist, Confirmation), NotFound
  index.css                 wood theme tokens and all styles
```

Product images are SVG illustrations, so the app has no image assets to host. To use real photography, replace `<ProductArt>` in the card, gallery and cart components with `<img>` tags and add an `images` field to `Product`.

## Next steps for production

- Connect a backend or headless commerce platform (Shopify Storefront API, Medusa, Saleor) in place of `data/products.ts`.
- Add a payment gateway (Razorpay or Stripe) at the place-order step in `Checkout.tsx`.
- Add accounts and order history.
