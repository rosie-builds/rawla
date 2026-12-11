# RAML · رَمْل

An Arabic-first fashion storefront for Cairo, with a clean English toggle and proper RTL.
Built as a Next.js App Router static export, installable as a PWA, with working cart, wishlist,
coupons, filters and a demo checkout that ends in a real order reference.

**Live:** https://rosie-builds.github.io/rawla/
**Repo:** https://github.com/rosie-builds/rawla

> **Demo store.** No payments are taken, no orders are placed and nothing ships. The payment step is a
> placeholder, card fields are never read or stored, and the notice appears in the header, the cart,
> the checkout and the footer.

---

## The brand

| | |
|---|---|
| Name | **RAML** (رَمْل), "sand" |
| City | Cairo — atelier in Zamalek |
| Category | Linen and Egyptian cotton, small runs, women / men / accessories |
| Palette | ink `#14120F` · bone `#F7F2E9` · sand `#E6D9C4` · clay `#A9502F` · olive `#4E5241` |
| Type | Reem Kufi + IBM Plex Sans Arabic (Arabic), Bodoni Moda + Inter (Latin) — all self-hosted |

The identity is Arabic-first: Arabic is the default language and the default document direction,
the wordmark is set in Arabic, prices are in EGP, and the English version is a genuine second
translation rather than a machine pass.

## Screenshots

### Home, Arabic (1440)

![Home page in Arabic at 1440px: mirrored campaign hero, sticky bilingual header and the new-arrivals grid](screenshots/01-home-ar.jpg)
*The hero campaign is mirrored in RTL so the models sit opposite the headline, and the header carries the free-shipping, returns and demo notices.*

### Home, English (1440)

![Home page in English at 1440px with the language toggled from the header](screenshots/02-home-en.jpg)
*Same page after the language toggle: direction flips to LTR, the Latin display face takes over and every string, price suffix and label switches language.*

### Shop with filters (1440)

![Shop page in Arabic with category, size, colour and price filters and a sort control](screenshots/03-shop-ar.jpg)
*Category, size, colour and price filters plus sorting, with live result counts, removable filter chips and the selected filters kept in the URL.*

### Product page (1440)

![Product page in Arabic with gallery, colour swatches, size selection with a sold-out size and accordions](screenshots/04-product-ar.jpg)
*Gallery with thumbnails, colour swatches, sizes with out-of-stock states struck through, an inline size guide and add-to-cart with a wishlist toggle.*

### Cart (1000)

![Cart page in Arabic with line items, quantity steppers, a free-shipping progress bar and a coupon field](screenshots/05-cart-ar.jpg)
*Quantity steppers, a free-shipping progress bar against the 2,500 EGP threshold, and the `RAML10` coupon applied to the summary.*

### Checkout (1000)

![Checkout address step in Arabic with validated contact and address fields and an order summary](screenshots/06-checkout-ar.jpg)
*Three steps (address, shipping, payment) with inline validation, governorate-based shipping rates, cash-on-delivery fee and a live order summary.*

### Demo order (1000)

![Order confirmation in Arabic showing the order reference, items, shipping address and demo notice](screenshots/07-order-ar.jpg)
*Placing the demo order produces a reference such as `RAML-7TT52`, stored in the browser and listed again under Account → Orders.*

### Home, Arabic (390)

![Home page in Arabic at 390px with the campaign hero and single-column product grid](screenshots/08-home-mobile-ar.jpg)
*At 390px the hero keeps its full-bleed campaign image, the nav collapses into a drawer and nothing scrolls sideways.*

### Shop, Arabic (390)

![Shop page in Arabic at 390px with the filter drawer button and a two-column product grid](screenshots/09-shop-mobile-ar.jpg)
*Mobile catalogue: filters move into a drawer, the grid drops to two columns and the sort control stays reachable.*

### Contact and FAQ, English (1440)

![Contact page in English with a message form, FAQ accordion and contact details](screenshots/10-contact-en.jpg)
*Contact form with validation, a five-question FAQ accordion and the atelier details, in the English layout.*

## Pages

| Route | What it is |
|---|---|
| `/` | Hero campaign, new arrivals, category tiles, atelier editorial band, best sellers, lookbook strip, newsletter |
| `/shop` | Catalogue with category, size, colour and price filters, four sort modes, result counts and filter chips |
| `/product/[slug]` | 12 products, gallery, colour and size selection, size guide, accordions, related products, sticky mobile buy bar |
| `/cart` | Line items, quantity steppers, free-shipping progress, coupon, governorate selector |
| `/checkout` | Three-step flow: address (validated), shipping method, payment placeholder → demo order |
| `/order?ref=` | Order confirmation with reference, items, address and delivery estimate |
| `/wishlist` | Saved pieces, persisted in localStorage |
| `/account` | Stored details plus the orders completed in this browser |
| `/about` | Brand story, values, atelier |
| `/contact` | Form, FAQ accordion, contact details |
| `/offline` | Served by the service worker when the network is gone |
| `404` | Not-found page |

## Commerce behaviour

- **Cart and wishlist persist** in `localStorage` (`rawla.cart.v1`, `rawla.wish.v1`), rehydrated after mount so the static HTML stays valid.
- **Free shipping** over 2,500 EGP, with a progress bar in the cart; below that, 60 EGP Cairo/Giza and 90 EGP elsewhere, 140 EGP express.
- **Coupons:** `RAML10` (10% off) and `WELCOME15` (15% off over 2,000 EGP). Invalid codes and unmet minimums are reported inline.
- **Size out-of-stock states** on the product page and on cards; a sold-out size cannot be added.
- **Order references** such as `RAML-7TT52` are generated at checkout, saved locally and re-openable from Account → Orders.
- **Demo notice** in the announcement bar, cart, checkout, order page and footer.

## Stack

- Next.js 15 App Router, `output: 'export'` (fully static), `basePath: /rawla`
- React 19, framer-motion for reveals and the mobile drawer, gated on `prefers-reduced-motion`
- Hand-written CSS with logical properties (`margin-inline`, `inset-inline`, `border-inline`) so RTL is a direction change, not a stylesheet fork
- Self-hosted fonts (33 woff2 subset files, ~1 MB) — no request to Google Fonts at runtime
- PWA: `manifest.webmanifest`, maskable icons, a service worker with an offline shell and `/offline` fallback
- Imagery: 8 generated photographs (campaign, lookbook, product stills, fabric macro) reused across the 12 SKUs

## Local development

```bash
npm install
npm run dev          # http://localhost:3000/rawla
npm run build        # static export into ./out
```

## Deploying

The site is published to the `gh-pages` branch of `rosie-builds/rawla`, and the source lives on `main`.

```bash
npm run build
touch out/.nojekyll       # keeps the _next/ folder intact on GitHub Pages
```

Then replace the contents of the `gh-pages` branch with `out/`. If you deploy under a different path or
a custom domain, the `/rawla` prefix lives in `next.config.mjs` (`basePath`/`assetPrefix`),
`lib/products.js` (`BASE`, used by `asset()`), `public/manifest.webmanifest`, `public/sw.js`,
`app/layout.jsx` (manifest, icons, service-worker registration) and `public/fonts/fonts.css`.

## Project layout

```
app/            routes, layout, global styles
components/     chrome (header/footer/drawer), providers (language, cart, wishlist, toasts), cards, icons
lib/            products, bilingual dictionary, localStorage store
public/         images, fonts, icons, manifest, service worker
screenshots/    the images in this README
```

---

All imagery is generated for this demo. RAML is an invented label; no real products, prices or
orders exist.
