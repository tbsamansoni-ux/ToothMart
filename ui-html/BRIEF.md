# ToothMart home page: brief for the 5 HTML variants

ToothMart is an Indian dental e-commerce platform. It sells dental materials, instruments and equipment to dentists, students and clinics, and oral-care products to families. Dentalkart (dentalkart.com) is the main competitor. Every variant must be a **professional, production-quality e-commerce home page** at the level of Dentalkart, Amazon or Nykaa: dense, content-rich, polished and trustworthy. It must not look like a landing page or a template.

## Brand
- Logo: `assets/logo-strip.png` (white "Tooth", purple "Mart" on an orange background, 1185×345). Show it on an orange (#FC6B04) area, or on its own orange rounded tile. `assets/logo-square.jpg` is the square app icon.
- Colours:
  - orange #FC6B04 (dark #D95700, soft #FFF1E6)
  - purple #5A23D8 (dark #3E139E, deep #2A0C7A, soft #F1EBFF)
  - ink #1D1830, muted text #5F5A73, lines #ECE8F5, page grey #F6F5FA
  - success green #12925A (soft #E5F6EE); sale red #E0322B, used sparingly
- No gradient washes and no emoji. Use inline SVG icons (stroke style, 1.8–2px), or Lucide via `https://unpkg.com/lucide-static@0.469.0/icons/<name>.svg` as an `<img>`. Inline SVG is preferred because it can take colour.
- Indian context: prices in ₹ with Indian grouping (₹1,24,500). Mention GST invoice, COD, UPI, EMI, pincode delivery, WhatsApp support.

## Shared data and images (use them; do not invent new image paths)
- `assets/data.js` defines `window.TM = { categories, products, brands, heroes, banners, articles }`. Read it first. Render repeated things (products, categories, brands) from it with `map().join('')`.
- Every image path in data.js is relative to the HTML file (for example `assets/img/cat-endo.jpg`). Use `loading="lazy"` below the fold and `object-fit: cover`. Product photos are scene photos of the product type, not studio packshots, so show them in a rounded square frame with `object-fit: cover`.
- Brand logos: `brands[i].logo` is a file in `assets/brands/` when we have the real logo. When it is null, draw a clean text wordmark in the brand's `color`.
- Prices, ratings and review counts are sample data. Put one small line near the first product rail: "Prices and ratings are sample data for this preview."
- Never invent testimonials, customer quotes, certifications, awards or big numbers like "50,000+ dentists". Use factual service promises instead: genuine products, expiry shown, GST invoice, COD, returns, delivery ETA.

## Every page must have (Dentalkart-level depth)
1. Thin announcement bar (rotating or marquee offers).
2. Header:
   - logo
   - big search with category select, placeholder and a live suggestions dropdown on typing, filtered from TM.products
   - deliver-to pincode
   - Login, Wishlist and Cart with a live count
3. A main category nav with a **mega menu** on hover and keyboard focus: columns of subcategories plus a promo image.
4. Hero with **real photos**: an auto-playing slider (with Prev/Next, dots and pause on hover) or a hero layout distinctive to the variant, plus side promo banners.
5. Shop by category with photos (12+).
6. Deals with a live countdown, and a product rail you can scroll sideways (scroll-snap, arrow buttons).
7. Several product rails or tabbed grids: Best sellers, New arrivals, Equipment, Student kits, Home care.
   - Each product card has: image, brand, name, rating stars and count, price, MRP struck through, % off, expiry chip, "Add to cart" (updates the cart count, shows a toast, adds to the mini cart) and a wishlist heart.
8. Shop by brand: logo wall.
9. Offer or marketing banners with photos (3+), a Clinic setup / Equipment EMI section and a Bulk quote section.
10. A section per audience: Dentists, Students, Home care.
11. Learning / blog cards from TM.articles.
12. Why ToothMart trust strip, app download band and newsletter.
13. A big SEO-style footer:
    - 5+ link columns and popular searches
    - payment methods as text chips: UPI, Visa, Mastercard, RuPay, Net banking, COD
    - address placeholder line, social icons
    - "© 2026 ToothMart"
14. A floating WhatsApp help button, and a mini-cart drawer that slides in from the right.

## Animation (tasteful, smooth, purposeful)
- Hero slider transitions (slide or fade with a slight Ken Burns zoom), reveal-on-scroll with IntersectionObserver (fade-up, staggered), hover lift and image zoom on cards, a marquee for brands or offers, a countdown, an add-to-cart "fly" or bump on the cart icon, and toasts.
- Everything is off under `@media (prefers-reduced-motion: reduce)`.

## Technical rules
- One self-contained HTML file per variant, in this folder, loading `assets/data.js` with `<script src="assets/data.js"></script>` before its own script. Inline CSS and JS. Google Fonts allowed. No other remote assets (no remote images, no CDN frameworks except optional lucide-static images). The page is also hosted where remote images are blocked.
- `<!DOCTYPE html>`, `<meta name="viewport" content="width=device-width, initial-scale=1">`, a `<title>`, and `<meta name="claude:search" content="...">` (2–3 sentences describing the page) right after the title.
- `:root{color-scheme:light}`: the site is light only. Body text is 15–16px and nothing is below 12px. Content max-width is 1320px with fluid gutters.
- Responsive: it must look right at 1440, 1024, 768 and 390px. On mobile:
  - the nav collapses to a hamburger drawer
  - rails stay sideways-scrollable
  - grids reflow
  - nothing widens the page (`*{box-sizing:border-box;min-width:0}`, `body{overflow-x:clip}`)
- Accessibility: real `<button>` and `<a>`, labels on inputs, visible focus rings, 44px tap targets, alt text on images, and aria-live on the cart count.
- JS: wrap it in `{ }` at the end of body and declare before use. No errors in the console. Forms use `preventDefault()`. Clipboard is in try/catch.
- Quality bar: it should look like a real shipped Indian e-commerce site, with crisp spacing, consistent radii, a clear type scale and strong visual hierarchy. It needs no placeholder grey boxes, no lorem ipsum and no broken layout.
