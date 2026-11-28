# SUTRA & CO. — Menswear Showcase (Rebrandable Demo)

A static, editorial showcase site for an Indian menswear and tailoring shop. It is built as a **pitch demo**: every word, colour, font, image, phone number and feature toggle comes from one config file plus a small data folder, so it can be rebranded for a new client in under an hour.

This is **not an e-commerce site**. There is no cart, checkout, payments, accounts or backend. Every call to action leads to a **WhatsApp chat, a phone call or a store visit**.

- **Live site:** https://sutra-retail-demo.vercel.app
- **Repository:** https://github.com/umarfarooqazmi/sutra-retail-demo

---

## Tech stack

| | |
|---|---|
| Framework | React 19 + TypeScript, Vite |
| Styling | Tailwind CSS v4 (theme tokens as CSS variables) |
| Routing | React Router (client-side, lazy-loaded pages) |
| Motion | Framer Motion (`LazyMotion`, respects `prefers-reduced-motion`) |
| Images | Real Unsplash photographs, resized to WebP (see [CREDITS.md](CREDITS.md)) |
| Hosting | Vercel (static, SPA rewrite in `vercel.json`) |

The Google Maps iframe on *Visit Us* is the only external embed. It needs no API key and loads only when scrolled near.

## Run, build, preview

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve dist/ locally
npm run images     # optimise new photos in public/images (see below)
```

Node 18+ is required (developed on Node 24).

## Project structure

```
├── index.html                  # Shell. SEO, Open Graph, fonts and theme tokens are injected from site.config at build time
├── vite.config.ts              # Vite + Tailwind + the "site-config-html" plugin
├── vercel.json                 # Rewrites every route to /index.html, cache headers
├── public/
│   ├── favicon.svg, og-image.jpg, robots.txt
│   └── images/{hero,collections,products,lookbook,tailoring,fabrics,brands,gallery,store}/
├── scripts/optimize-images.mjs # Resize + convert photos to WebP
└── src/
    ├── config/site.config.ts   # ★ Brand, theme, contact, copy, CTAs, WhatsApp templates, toggles, SEO
    ├── data/
    │   ├── catalogue.ts        # ★ Collections + products
    │   ├── content.ts          # ★ Lookbook, tailoring services, fabrics, brands, gallery, About, testimonials
    │   └── credits.ts          # Photo credits (shown on About page)
    ├── lib/                    # whatsapp.ts (wa.me / tel / mailto builders), format.ts, theme.ts, useTitle.ts
    ├── components/
    │   ├── Layout.tsx          # Header + "More" menu, mobile menu, Footer, MobileActionBar, FloatingWhatsApp
    │   ├── ui.tsx              # Reveal, SectionHeading, PageHeader, Img, WhatsAppButton, CallButton,
    │   │                       # DirectionsButton, CTASection, TextLink
    │   ├── cards.tsx           # ProductCard, CollectionCard, BrandWordmark
    │   └── Icons.tsx
    └── pages/                  # Home, Collections, Lookbook, Tailoring, FabricGuide, Brands,
                                # About, Gallery, Visit, Contact, NotFound
```

★ = the only files you need to touch to rebrand.

## Feature toggles

In `src/config/site.config.ts` → `features`:

| Toggle | When `false` |
|---|---|
| `showPrices` | All prices are hidden and replaced with "Price on request" (labels in `site.labels`). **Off in the demo.** |
| `showLookbook` | Lookbook page, nav link and homepage lookbook teaser are removed; `/lookbook` redirects home |
| `showTailoring` | Tailoring page, nav link and homepage tailoring section are removed |
| `showFabricGuide` | Fabric Guide page, nav link and homepage craftsmanship section are removed |
| `showBrandsWeCarry` | Brands page, nav link and homepage brand marquee are removed |
| `showFloatingWhatsApp` | Hides the desktop floating WhatsApp button |
| `showDirectionsInMobileBar` | Removes the Directions button from the mobile bottom bar |

To hide a single product's price, set its `price` to `null` in `catalogue.ts`.

## How conversion works

- **Mobile:** a sticky bottom bar on every page with WhatsApp, Call and Directions. The page has bottom padding plus `env(safe-area-inset-bottom)` so the bar never covers content.
- **Desktop:** a small floating WhatsApp button, plus a "Book a Store Visit" button in the header.
- **WhatsApp links** use `https://wa.me/<number>?text=<URI-encoded message>`. Templates for general, product, lookbook, store visit, tailoring, fabric, brand and contact-form messages live in `site.whatsapp`, and `{product}`, `{look}`, `{service}`, `{fabric}` and other tokens are filled in automatically.
- **Contact form** builds a pre-filled WhatsApp or email message. Nothing is submitted to a server.
- Every CTA has a `data-cta="…"` attribute, so analytics can be added later without changing components.

## Rebrand for a new client: checklist

1. **Brand.** In `site.config.ts → brand`, set `name`, `shortName`, `tagline` and `established`. For an image logo, put the file in `public/images/store/` and set `brand.logo.image`.
2. **Favicon.** Replace `public/favicon.svg` (edit the letter and colour) or point `brand.favicon` to a new file.
3. **Colours.** In `theme.colors`, set background, surface, ink, primary, secondary and accent. Keep text contrast at 4.5:1 or above.
4. **Fonts.** Set `theme.fontPreset` to `'cormorant-manrope'`, `'playfair-dmsans'` or `'bodoni-inter'`, or add your own entry to `FONT_PRESETS`.
5. **Contact.** In `contact`, set:
   - `whatsappNumber` (digits only, with country code, e.g. `9198XXXXXXXX`), `phoneDisplay` and `phoneDial`
   - `email`, `address`, `hours` and `socials`
   - **⚠ The demo uses a placeholder number (`919000000000`). Replace it before showing the site to real customers.**
6. **Map.** In `contact.mapEmbedUrl`, replace the `q=` value with the shop's name and address, URL-encoded. Do the same for the destination in `contact.directionsUrl`. You can also paste the iframe `src` from Google Maps → Share → Embed.
7. **Copy.** Edit `hero`, `home.*`, `pages.*`, `storeVisitCta`, `footer` and `cta` labels.
8. **WhatsApp templates.** Adjust the tone in `whatsapp.*`. Keep the `{tokens}`.
9. **Catalogue.** Edit `src/data/catalogue.ts`: 3–5 collections and 8–12 products, each with a name, collection, description, price (or `null`) and image.
10. **Editorial.** Edit `src/data/content.ts`: lookbook (season, intro, blocks), tailoring services (turnaround, price), fabrics, brands, gallery, About story and testimonials.
11. **Photos.** Drop the client's photos into the matching `public/images/<folder>/`, using the **same filename** to replace an image. Run `npm run images` to resize and convert them to WebP. Update alt text in the data files.
12. **Toggles.** Switch off any section the client doesn't need (see *Feature toggles*).
13. **SEO.** In `seo`, set `title`, `description`, `siteUrl` (the production URL) and `ogImage`. Regenerate `public/og-image.jpg` (1200×630) from a client photo.
14. **Credits.** Update `CREDITS.md` and `src/data/credits.ts` if you use new stock photos. Delete both if all photos belong to the client.
15. **Check.** Run `npm run build` and fix any errors, then test on a phone: WhatsApp opens with the right text, Call dials, Directions opens Maps, and a refresh on a deep link (e.g. `/tailoring`) works.
16. **Deploy** (see below).

## Photography rules (for anyone adding images)

The client brief requires: **menswear only**. Never include women or girls anywhere in frame, including background people, reflections and silhouettes. Never include shirtless men, shorts above the knee, revealing outfits, alcohol, parties, nightlife, dancing crowds, idols or symbols of other faiths, prominent tattoos, or AI-generated images. Prefer modestly dressed male models, flat lays, hangers, male mannequins, fabric close-ups, tailoring scenes and Indian architecture. Review every image, including its background, before publishing.

## Placeholders

- **Contact details:** phone `+91 90000 00000`, WhatsApp `919000000000`, email `hello@sutraandco.example` and the street address are demo placeholders.
- **Brands We Carry:** fictitious names shown as text wordmarks. No real trademarks are used.
- **Images:** none. All images are real licensed photographs (see `CREDITS.md`).

## Deploying

### GitHub

```bash
git init && git add -A && git commit -m "Initial commit"
gh repo create sutra-retail-demo --public --source=. --remote=origin --push
```

### Vercel (CLI)

```bash
npx vercel login          # once
npx vercel link           # framework: Vite · build: npm run build · output: dist
npx vercel --prod
npx vercel git connect    # auto-deploy on every push to main
```

### Vercel (dashboard)

1. Go to https://vercel.com/new and import the GitHub repo.
2. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
3. Click Deploy. Every push to `main` redeploys automatically.

`vercel.json` rewrites all routes to `/index.html`, so refreshing a deep link such as `/lookbook` or `/collections?category=wedding` does not return a 404.
