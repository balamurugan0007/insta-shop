# Instagram Seller Starter Pack

A reusable, mobile-first, zero-dependency storefront built with **HTML5, CSS3, and Vanilla JavaScript (ES6+)** for small Instagram businesses across Tamil Nadu, India (home bakers, saree boutiques, jewellery makers, home food kitchens, and handmade gift shops).

Customise a complete client website in minutes by editing **`config.js`**, **`products.js`**, and dropping images into **`images/products/`** — without modifying application logic.

---

## 1. Project Overview

Most Indian Instagram sellers lose orders in chaotic DMs asking *"Price?"*, *"Available?"*, *"500g or 1kg?"*, and *"Delivery charge to Anna Nagar?"*.

This starter pack combines three tools in one fast, single-page mobile website designed specifically for Instagram's in-app browser:

1. **Instagram Link-in-Bio Hub** — Shop profile, logo, highlights, WhatsApp, Instagram, Google Maps, and Call links.
2. **Visual Product Catalogue** — Category tabs, instant bilingual search, variant pricing, stock states, and lazy-loaded photography.
3. **WhatsApp Shopping Cart & Checkout** — Area-based delivery charge calculation, minimum-order validation, and one-tap prefilled `wa.me` order messages.

---

## 2. Features

- **100% Centralised Configuration (`config.js`)** — Change brand identity, colours, contact channels, delivery zones, hours, policies, FAQ, testimonials, and section visibility from a single file.
- **English & Tamil (தமிழ்) Support** — Instant language switching without reloading or losing cart items, with dedicated Tamil font fallbacks and diacritic-safe line heights.
- **Smart Shopping Bag** — In-memory cart with `try/catch`-protected `localStorage` persistence, in-cart variant switching, quantity controls, and a persistent mobile bottom cart bar.
- **Structured WhatsApp Checkout** — Validates customer name, delivery area, address, delivery date, and minimum order before opening `wa.me` with a clean itemised bill. Never falsely claims an order is confirmed before the seller replies.
- **Theme System** — Supports Light Mode, Dark Mode, OS `system` preference, and custom client brand hex colours.
- **PWA Ready** — Web App Manifest, PNG home-screen icons (192px, 512px, maskable, Apple Touch Icon), in-app install button, offline banner, and `offline.html` fallback.
- **Zero-Framework & `file://` Compatible** — Works directly by double-clicking `index.html` locally or deploying directly to Netlify, Vercel, or GitHub Pages with zero build step.
- **Optional Upgrades Built In** — Dormant GA4/Plausible analytics and an optional Google Sheets CSV product loader (`google-sheets-products.js`).

---

## 3. Technology Stack

- **HTML5** (semantic landmarks, ARIA roles, SEO + Open Graph + Twitter metadata)
- **CSS3** (mobile-first responsive grid, CSS custom properties, `prefers-reduced-motion`, safe-area insets)
- **Vanilla JavaScript (ES6+)** (modular IIFE, safe DOM creation via `createElement`/`textContent`, zero runtime dependencies)
- **No frameworks, no backend, no database, no payment gateway, no mandatory build step.**

---

## 4. Folder Structure

```text
instagram-seller-starter/
├── index.html                  # Semantic storefront markup (no hardcoded client info)
├── styles.css                  # Complete responsive styling, light/dark themes & Tamil typography
├── app.js                      # Application engine (validation, i18n, cart, WhatsApp checkout, PWA)
├── config.js                   # ALL client-specific settings, policies, FAQ, reviews & UI strings
├── products.js                 # Data-driven product catalogue (local JS, works on file://)
├── google-sheets-products.js   # Optional Google Sheets CSV product loader (disabled by default)
├── manifest.json               # PWA Web App Manifest
├── service-worker.js           # Static asset caching & offline fallback
├── offline.html                # Bilingual offline fallback page
├── README.md                   # Complete documentation & handover checklists
├── assets/
│   ├── favicon.svg             # Browser tab favicon
│   ├── logo-placeholder.svg    # Default brand emblem
│   └── icons/
│       ├── apple-touch-icon.png
│       ├── icon-192.png
│       ├── icon-512.png
│       └── icon-maskable-512.png
└── images/
    ├── og-image.jpg            # Social sharing preview card (1200x630 or 4:3)
    ├── products/               # Product photography & illustrations
    └── testimonials/           # Optional future customer photos
```

### How Modules Communicate

1. **`config.js`** defines `CONFIG` (client settings) and `STRINGS` (English & Tamil interface dictionary).
2. **`products.js`** defines `PRODUCTS` (local product catalogue array).
3. **`google-sheets-products.js`** (optional) exposes `window.loadGoogleSheetsProducts()`, invoked asynchronously by `app.js` only when `CONFIG.googleSheets.enabled === true`.
4. **`app.js`** validates `CONFIG` and `PRODUCTS`, hydrates `index.html` safely via `textContent`/`createElement`, manages cart and language state, and builds `wa.me` links.

---

## 5. How to Customise `config.js`

Open `config.js` and edit the `CONFIG` object:

- **`shopName`**, **`tagline`**, **`area`**: Brand title and bilingual intro.
- **`logo`**: Set either an image path (`"assets/client-logo.png"`) or an emoji (`"🍰"`).
- **`whatsappNumber`**, **`instagramUrl`**, **`mapsUrl`**, **`phone`**, **`email`**: Leave any unused channel as `""` — its button hides automatically.
- **`developer`**: Set your own agency/freelancer name and WhatsApp number so the footer credit (`"Made by [Your Name]"`) generates referral leads for you!

> **Demo Notice:** The included demo uses `919999999999` and clearly marked sample reviews. Always replace these with real verified client details before publishing.

---

## 6. How to Add and Edit Products

Open `products.js` and edit the `PRODUCTS` array (recommended 5 to 100 items):

```js
{
  id: "saree-001",
  name: {
    en: "Kanchipuram Soft Silk Saree",
    ta: "காஞ்சிபுரம் சாஃப்ட் சில்க் புடவை"
  },
  description: {
    en: "Handwoven pure zari border soft silk saree with contrast blouse piece.",
    ta: "தூய சரிகை பார்டர் கொண்ட மென்மையான காஞ்சிபுரம் பட்டுப் புடவை."
  },
  price: 4850,
  category: "Silk Sarees",
  image: "images/products/kanchipuram-silk.webp",
  tags: ["Bestseller", "Handloom"],
  inStock: true,
  customisable: false,
  variants: [
    { name: "Standard (6.2m)", price: 4850 },
    { name: "With Fall & Pico", price: 5050 }
  ]
}
```

- **No variants?** Simply omit the `variants` property — `price` will be used automatically.
- **Out of stock?** Set `inStock: false`. The card displays "Sold Out" and disables Add to Bag.

---

## 7. How to Add Product Images

1. Save photos inside `images/products/` using lowercase hyphenated names (e.g. `chocolate-truffle-cake.webp`).
2. Reference the relative path in `products.js`: `"images/products/chocolate-truffle-cake.webp"`.
3. Also update `images/og-image.jpg` (or `.webp`) and `CONFIG.seo.ogImage` for WhatsApp/Instagram link previews.
4. If an image file is missing or fails to load, the storefront automatically displays a clean fallback card instead of a broken image box.

---

## 8. Image Compression Recommendations

- **Preferred Format:** WebP (`.webp`) or compressed JPEG (`.jpg`).
- **Dimensions:** `800 × 600 px` (4:3 aspect ratio) for product cards.
- **Target File Size:** Under **80–150 KB** per product image so pages load fast on 4G mobile data inside Instagram's in-app browser.
- **Free Tools:** [Squoosh.app](https://squoosh.app), TinyPNG, or `cwebp -q 80 input.jpg -o output.webp`.

---

## 9. How to Change Colours

In `config.js`, edit `CONFIG.theme`:

```js
theme: {
  primary: "#7A1F3D",    // Primary buttons, prices, active accents (e.g. Deep Maroon for Sarees)
  background: "#FFFBF7", // Light mode page canvas
  surface: "#FFFFFF",    // Card backgrounds
  text: "#2A1E22",       // High-contrast body text
  accent: "#D9A86C",     // Subtle secondary accent
  darkMode: "system"     // "system" | "light" | "dark"
}
```

Tip: Always choose a `primary` colour with at least **4.5:1 contrast** against white text (`#FFFFFF`) for WCAG AA readability.

---

## 10. How to Enable Tamil

- The storefront supports **English (`en`)** and **Tamil (`ta`)** simultaneously via the top utility bar toggle.
- To make **Tamil the default language** for a client, set `language: "ta"` in `config.js`.
- Add Tamil product names and descriptions under `name.ta` and `description.ta` in `products.js`. If a Tamil field is left blank, it safely falls back to the English text.

---

## 11. How to Configure WhatsApp

In `config.js`:

```js
whatsappNumber: "919840012345"
```

- Use **digits only** with country code (`91` for India). Do not include `+`, spaces, or hyphens.
- If a 10-digit Indian number is entered, `app.js` automatically prefixes `91`.
- If the number is blank or malformed, a clear configuration warning appears and checkout is safely disabled.

---

## 12. How to Configure Delivery Charges

In `config.js`, update `CONFIG.delivery`:

```js
delivery: {
  notes: { en: "Delivery across Chennai.", ta: "சென்னை முழுவதும் டெலிவரி." },
  minimumOrder: 300,
  defaultCharge: 50,
  freeDeliveryAbove: 1500, // Set to 0 to disable free delivery threshold
  pickupAvailable: true,
  pickupLabel: { en: "Self Pickup (₹0)", ta: "நேரடி பிக்கப் (₹0)" },
  areaCharges: [
    { area: "Anna Nagar", charge: 30 },
    { area: "Kilpauk", charge: 40 },
    { area: "Velachery", charge: 80 }
  ]
}
```

---

## 13. How to Enable and Disable Sections

Toggle any section on or off in `CONFIG.sections`:

```js
sections: {
  hero: true,
  announcement: true,
  categories: true,
  products: true,
  howToOrder: true,
  testimonials: false, // Hide until client collects real reviews
  faq: true,
  delivery: true,
  footer: true
}
```

---

## 14. How to Enable Analytics

Analytics is **disabled by default** and loads zero third-party scripts when off.

To enable **Google Analytics 4**:
```js
analytics: { enabled: true, provider: "ga4", trackingId: "G-XXXXXXXXXX" }
```

To enable **Plausible**:
```js
analytics: { enabled: true, provider: "plausible", trackingId: "clientdomain.in" }
```

Tracked events (zero personal data collected): `add_to_cart`, `remove_from_cart`, `begin_checkout`, `order_sent`.

---

## 15. How to Use Optional Google Sheets Upgrade

Clients who want to update prices or stock themselves without touching code can manage products in Google Sheets:

1. Create a Google Sheet with Row 1 column headers:
   `id, name_en, name_ta, description_en, description_ta, price, category, image, tags, inStock, customisable, variants`
2. Format examples:
   - `tags`: `Bestseller|Eggless`
   - `variants`: `500g:650|1kg:1200` (leave empty if single-price)
   - `inStock`: `true` or `false`
3. Click **File → Share → Publish to web**, choose your sheet tab and **Comma-separated values (.csv)**, click **Publish**, and copy the HTTPS URL.
4. In `config.js`:
   ```js
   googleSheets: {
     enabled: true,
     csvUrl: "https://docs.google.com/spreadsheets/d/.../pub?output=csv",
     cacheMinutes: 15
   }
   ```
5. `google-sheets-products.js` automatically loads, validates, caches, and falls back to `products.js` if offline or if the sheet is unreachable.

---

## 16. How to Test Locally

- **Instant File Test:** Double-click `index.html` to open it directly via `file://`. All catalogue, cart, search, Tamil toggle, and WhatsApp features work immediately.
- **Local HTTP Server (for testing PWA & Service Worker):**
  ```bash
  npx serve .
  # or
  python3 -m http.server 8000
  ```
  Then open `http://localhost:8000`.

---

## 17. Deploy Using Netlify (Free)

1. Put the client's customised folder (`index.html`, `styles.css`, `app.js`, `config.js`, `products.js`, `manifest.json`, `service-worker.js`, `offline.html`, `assets/`, `images/`) into a single folder.
2. Log in to [app.netlify.com](https://app.netlify.com).
3. Drag and drop the folder onto **Sites → Add new site → Deploy manually** (or connect a Git repository with **Build command:** blank and **Publish directory:** `.`).

---

## 18. Deploy Using Vercel (Free)

1. Push the folder to GitHub or run `npx vercel` inside the project folder.
2. Framework Preset: **Other** (no build command needed; output directory `.`).

---

## 19. Deploy Using GitHub Pages (Free)

1. Push the files to a GitHub repository.
2. Go to **Settings → Pages → Build and deployment → Deploy from a branch** (`main` / `/root`).
3. Because all script, CSS, manifest, and image paths are relative (`./`), the site works cleanly on subpath URLs like `https://username.github.io/client-shop/`.

---

## 20. Connect a Custom Domain

1. Buy a domain (e.g. `.in` or `.com`) from Namecheap, Porkbun, Cloudflare, or GoDaddy.
2. In Netlify/Vercel/GitHub Pages, add the custom domain under **Domain Settings**.
3. Copy the provided `A` record / `CNAME` record into your domain registrar's DNS settings.
4. Wait for automatic HTTPS/SSL provisioning, then paste the live HTTPS URL into `CONFIG.seo.canonicalUrl` in `config.js`.

---

## 21. PWA & Offline Limitations (Honest Notes)

- **HTTPS Required:** Service workers, offline caching, and "Install App" prompts only activate on `https://` or `http://localhost`. Opening `index.html` via `file://` runs the full storefront normally, but browsers block service worker registration over `file://`.
- **Instagram In-App Browser:** Instagram's built-in browser does not trigger Android's `beforeinstallprompt` event; customers who want to install the PWA should tap "Open in Chrome / Safari".
- **WhatsApp Requires Internet:** While previously visited catalogue pages remain viewable offline, sending a WhatsApp order requires an active internet connection.
- **Privacy:** The service worker strictly caches static public storefront files and never caches customer details or cart contents.

---

## 22. Troubleshooting

| Symptom | Likely Cause | Fix |
| :--- | :--- | :--- |
| Red config banner at top | Missing/invalid `whatsappNumber` in `config.js` | Enter digits only with country code, e.g. `"919840012345"`. |
| Product shows fallback placeholder | Wrong filename or case mismatch in `images/products/` | Verify exact lowercase path in `products.js`. |
| Place Order disabled / errors | Cart below `minimumOrder` or missing required form fields | Check `CONFIG.delivery.minimumOrder` and required inputs. |
| Service Worker not updating | Browser holding old cache | Increment `CACHE_NAME` (`v1` → `v2`) in `service-worker.js`. |
| Google Sheets items not loading | Sheet not published as CSV or not `https://` | Re-publish as `.csv` and verify `CONFIG.googleSheets.enabled: true`. |

---

## Per-Client Launch Checklist

- [ ] Replace `CONFIG.shopName`, `tagline`, `area`, and `logo` in `config.js`.
- [ ] Replace demo `whatsappNumber` (`919999999999`) with the client's real WhatsApp number and send a test order.
- [ ] Update `instagramUrl`, `mapsUrl`, `phone`, and `email` (leave unused ones `""`).
- [ ] Set brand colours in `CONFIG.theme` and verify text contrast in both Light and Dark mode.
- [ ] Update `CONFIG.delivery` areas, charges, minimum order, business hours, and policies.
- [ ] Replace demo `PRODUCTS` in `products.js` with real products, Tamil titles, prices, variants, and compressed WebP/JPG photos.
- [ ] Replace sample `testimonials` with genuine client reviews (and set `testimonialsNotice.isSampleDemo = false`), OR hide the section via `sections.testimonials = false`.
- [ ] Update `manifest.json` (`name`, `short_name`, `theme_color`) and replace `assets/icons/` + `assets/favicon.svg` + `images/og-image.jpg`.
- [ ] Set `CONFIG.seo.title`, `description`, and `canonicalUrl`.
- [ ] Update `CONFIG.developer` with your name and WhatsApp number.
- [ ] Test inside Instagram's in-app browser on a real Android phone and iPhone.

---

## Commercial Client Handover — Information Collection Checklist

Collect these 20 items from every small business owner before customising their starter pack:

1. Shop name (English & Tamil if preferred)
2. High-resolution business logo (SVG or transparent PNG)
3. Primary & accent brand colours (or Instagram feed reference)
4. Instagram profile URL
5. WhatsApp Business phone number (with country code)
6. Business locality / full pickup address
7. Google Maps location link
8. Product photos (4:3 or square, clear lighting)
9. Product names (English + optional Tamil)
10. Short product descriptions (1–2 sentences)
11. Product base prices (₹)
12. Product variants & variant prices (e.g. 500g / 1kg, S / M / L)
13. Current stock availability & customisable flags
14. Supported delivery areas / localities
15. Delivery charges per area & free-delivery threshold (if any)
16. Minimum order amount (₹)
17. Business hours (Monday–Sunday)
18. Verified customer testimonials (3–6 genuine reviews, or opt to hide)
19. Top 4–6 Frequently Asked Questions & answers
20. Custom-order lead time, payment mode (UPI/COD), and cancellation policy

---

## Five Paid Add-On Ideas (Upsell Separately)

Keep the core starter pack lean and fast, and offer these optional paid upgrades to increase revenue per client:

1. **Google Sheets Live Inventory Setup & Training (₹1,500–₹2,500):** Configure the included `google-sheets-products.js`, design a clean client spreadsheet with dropdown stock toggles, and record a 5-minute Tamil/English walkthrough video.
2. **Custom Domain + Branded Email & Link-in-Bio Setup (₹2,000/yr):** Purchase/connect a `.in` domain, set up SSL, update their Instagram bio link, and configure WhatsApp Business auto-replies.
3. **Festive Campaign Banners & Seasonal Menu Refresh Retainer (₹1,000/month):** Monthly product photography compression, Pongal/Diwali/Christmas announcement banners, and seasonal combo additions.
4. **Custom Branded QR Standee & Packaging Insert Design (₹1,500):** Printable table-tent / box-insert QR code linking straight to their storefront so offline/repeat buyers reorder directly via WhatsApp.
5. **Product Photography Enhancement & Catalogue Copywriting Pack (₹2,500–₹4,000):** Background cleanup, colour-matched 4:3 crops, WebP optimisation, and crisp bilingual English + Tamil product descriptions for up to 30 products.

---

## QA & Testing Checklist

- [ ] Desktop layout verified (`1280px`–`1440px`) — balanced split hero, 3-column product grid, clean 3-zone header.
- [ ] Mobile layout verified (`360px`–`430px`) — zero horizontal overflow, 44px+ touch targets, sticky mobile cart bar does not cover floating WhatsApp button.
- [ ] Tamil (`தமிழ்`) toggle updates all UI labels, headings, product names/descriptions, cart labels, and `<html lang="ta">` without reloading or losing cart items; zero clipped Tamil glyphs.
- [ ] Category tabs filter accurately and support keyboard `ArrowLeft`/`ArrowRight`/`Home`/`End`.
- [ ] Live search matches English names, Tamil names, descriptions, categories, and tags; clear button resets cleanly.
- [ ] Variant selection updates card price immediately; products without variants render cleanly without empty rows.
- [ ] Out-of-stock products show Sold Out state and cannot be added to bag.
- [ ] Cart supports add, increment, decrement, variant switching inside cart, remove, subtotal, area-based delivery charge, free-delivery threshold, and grand total.
- [ ] Minimum-order validation and required customer field validation block invalid submissions with clear messages.
- [ ] WhatsApp checkout builds properly URL-encoded `https://wa.me/...` link, handles long orders gracefully, and displays an honest pending-confirmation note.
- [ ] Missing product images render a polished fallback card (tested with seasonal item).
- [ ] App continues working cleanly when `localStorage` is disabled/blocked (in-memory fallback).
- [ ] Light Mode & Dark Mode both maintain high text contrast across all cards, inputs, and modals.
- [ ] Keyboard navigation (`Tab`, `Enter`, `Space`, `Escape` to close drawer/modal) and FAQ ARIA states work cleanly.
- [ ] Offline banner reacts to `online`/`offline` events and `offline.html` is precached by `service-worker.js`.
