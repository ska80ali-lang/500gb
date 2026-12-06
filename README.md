# The 500GB Creator Editor Bundle: Landing Page

A premium, mobile-first landing page for **The 500GB Creator Editor Bundle**, a large collection of video-editing assets. The page explains the bundle and sends interested visitors to an **external SuperProfile checkout**.

> **This project is only a landing page.** It has no checkout, payment, cart, order form, customer form, login or download system, and no video player. Every purchase button links to one configurable checkout URL.

---

## 1. Overview

The page is one route (`/`) with these sections:

| # | Section | File |
|---|---|---|
| 1 | Sticky header (tablet and desktop only; hidden on phones) | `components/layout/Header.tsx` |
| 2 | Split hero: headline and CTA on the left, the product box image (gently floating, with floating fact chips) on the right | `components/sections/HeroSection.tsx`, `BundleBox.tsx` |
| 3 | Key numbers strip | `StatsSection.tsx` |
| 4 | What's inside (5 category cards) | `BundleOverviewSection.tsx` |
| 5 | Visual showcase (image per category, LUT before/after slider) | `AssetShowcaseSection.tsx` |
| 6 | "Stop searching" comparison and a mid-page CTA | `BenefitsSection.tsx` |
| 7 | Software compatibility, with disclaimer | `CompatibilitySection.tsx` |
| 8 | Who it's for | `AudienceSection.tsx` |
| 9 | 24-hour course bonus | `BonusSection.tsx` |
| 10 | Access & pricing (offer card) | `OfferSection.tsx` |
| 11 | FAQ accordion | `FAQSection.tsx`, `FAQAccordion.tsx` |
| 12 | Final CTA | `FinalCTASection.tsx` |
| 13 | Footer with policy links | `components/layout/Footer.tsx` |

Also included: a mobile sticky price bar (hides over pricing, FAQ, final CTA and footer), a "purchase link available soon" notice, Privacy / Terms / Refund pages, a support email, a 404 page, an auto-generated social image, a sitemap and `robots.txt`.

## 2. Tech stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4
- Lucide React icons
- Geist font (self-hosted through the `geist` package, so no external font requests)
- `next/image` for optimised images

Server components are the default. Only the interactive parts are client components: CTA button, notice, FAQ, sticky bar and before/after slider.

**Colours:** the palette (white / `#F5F5F7` backgrounds, `#1D1D1F` text, `#0071E3` blue accent) is defined once in the `@theme` block of `app/globals.css`. Change a value there to restyle the whole site.

## 3. Folder structure

```
app/
  layout.tsx            Root layout, fonts, SEO metadata
  page.tsx              The landing page (section order)
  globals.css           ★ Theme colours (Apple-style light palette), base styles
  opengraph-image.tsx   Social share image (generated from config)
  twitter-image.tsx
  icon.svg              Favicon
  robots.ts, sitemap.ts, not-found.tsx
  privacy-policy/, terms/, refund-policy/   Legal pages (text in config/legal.ts)
components/
  layout/               Header, Footer, Logo, PolicyPlaceholder
  sections/             One file per page section
  ui/                   CheckoutButton, CheckoutNotice, StickyMobileCTA, FAQItem,
                        AssetCard, AssetImage, BeforeAfter, SectionHeading, Button
config/
  product.ts            ★ Product facts: price, copy, categories, software, FAQ, images
  site.ts               ★ Brand, navigation, policy links, support email, social, SEO text
  legal.ts              ★ Privacy Policy, Terms & Conditions, Refund Policy text
lib/
  checkout.ts           Reads and validates the checkout URL
  analytics.ts          Click-tracking hook (no-op until analytics is added)
public/assets/          Product images (see section 9)
```

## 4. Install

Requires Node.js 20.9 or newer.

```bash
npm install
```

## 5. Run the development server

```bash
npm run dev
```

Open http://localhost:3000. Image spots without a file show a labelled placeholder until you add the image (see section 9).

## 6. Production build

```bash
npm run build     # type-checks and builds
npm start         # serves the production build
npm run lint      # ESLint
npm run typecheck # TypeScript only
```

## 7. Update the price

Open `config/product.ts` and change one value:

```ts
price: 39,
```

Every price on the site reads from this value: hero button, offer card, sticky bar, final CTA and social image.

**Comparison price (hero only):** `compareAtPrice: 1999` shows ~~₹1,999~~ next to ₹39, under the "Launch price" tag. It matches the Sub Total shown on the SuperProfile checkout. Change it in `config/product.ts`, or set it to `null` to hide it. Use a genuine regular or earlier price: Indian consumer rules treat made-up reference prices as misleading. It is formatted in Indian style (₹39, ₹1,499). The site never shows a countdown, deadline or fake stock message.

## 8. Update product text

All product copy is in `config/product.ts`:

- `name`, `tagline`, `description`
- `stats` (500GB+, 1,00,000+, 6 platforms, 24 hrs)
- `categories`: name, description, examples, showcase heading, body, points and image for each
- `software` and `compatibilityDisclaimer`
- `comparison` (without/with lists), `audience`, `access`, `bonus`, `priceLabel`
- `cta`: button labels and the "available soon" message
- `faqs`: questions and answers

Navigation, SEO title and description, policy links, the support email (`contact.email`) and social links are in `config/site.ts`. The support email appears in the footer, the FAQ section and on every legal page.

**Legal pages:** the text of `/privacy-policy`, `/terms` and `/refund-policy` is in `config/legal.ts`. Edit it there, and update `LAST_UPDATED` when you do. The refund policy treats the bundle as a non-refundable digital product, except when files are corrupted or won't download, access isn't received, or there's a duplicate charge, and the issue can't be fixed. Problems must be reported within `REFUND_REPORT_WINDOW_DAYS` (7) days. These are plain-language templates, not legal advice; have them reviewed if you need certainty. Section headings that are not product facts are written directly in each section file.

## 9. Add product images

Real images are in `public/assets/hero/` and `public/assets/showcase/` (compressed WebP, 70–215 KB each; `next/image` then serves resized AVIF/WebP, about 20–55 KB per image on phones). Any slot whose `src` is `null` shows a **labelled placeholder** instead. The plugins slot is still a placeholder.

To add a real image:
1. Put the file in `public/assets/` (for example `public/assets/transitions/preview.webp`).
2. In `config/product.ts`, set that slot's `src` (for example `src: "/assets/transitions/preview.webp"`) and update its `alt` text.

| Slot in `config/product.ts` | Ratio | What to add |
|---|---|---|
| `categories` → transitions → `showcase.image` | 16:10 | Still frame or contact sheet from the transition packs |
| `lutBeforeImage` | 16:10 | An ungraded (flat) frame |
| `categories` → luts → `showcase.image` | 16:10 | **The same frame** after one of the bundle's LUTs. With both set, a before/after slider appears |
| `categories` → sfx → `showcase.image` | 16:10 | Timeline screenshot using the sound effects |
| `categories` → vfx → `showcase.image` | 16:10 | Fire, smoke or light-leak overlay still |
| `categories` → plugins → `showcase.image` | 16:10 | Screenshot of a plugin or tool that is actually included |

Use WebP or AVIF at about 1600×1000 px. `next/image` serves resized versions automatically. Only use images you own or are licensed to use.

Hero image: `product.heroImage` (transparent WebP). Set its `src` to `null` to fall back to the code-drawn box in `components/sections/BundleBox.tsx`. These visuals are drawn in code and need no image files: the category card artwork (`components/ui/AssetArt.tsx`) and the 24-hour bonus dial (`components/sections/BonusSection.tsx`).

Social image: `app/opengraph-image.tsx` builds it from config. To use your own, delete that file and `app/twitter-image.tsx`, then add `app/opengraph-image.png` (1200×630). Favicon: replace `app/icon.svg`.

## 10. Add the SuperProfile checkout URL

Every purchase button on the site uses **one** setting: `NEXT_PUBLIC_CHECKOUT_URL`.

- **Empty (default):** clicking a purchase button shows "Purchase link will be available soon." Nothing breaks and nothing navigates.
- **Set:** every purchase button becomes a normal link to that URL. Only full `https://` links are accepted; anything else is ignored and treated as empty.

**Locally:** copy `.env.example` to `.env.local` and fill it in:

```bash
NEXT_PUBLIC_CHECKOUT_URL=https://superprofile.bio/your-product-link
```

**On Vercel:** go to Project → Settings → Environment Variables, add `NEXT_PUBLIC_CHECKOUT_URL` for Production (and Preview if you want it), then **redeploy**. `NEXT_PUBLIC_` values are built into the page, so a redeploy is required after any change.

Checkout opens in the same tab. To open it in a new tab instead, set `checkoutOpensInNewTab: true` in `config/product.ts`.

## 11. Site URL for SEO

The site is configured for **https://editorbundle.vercel.app**. It is used for the canonical URL, `sitemap.xml`, `robots.txt` and social-card URLs.

If you later connect a custom domain, set `NEXT_PUBLIC_SITE_URL` to it (e.g. `https://www.yourdomain.com`, no trailing slash) in Vercel and redeploy. You can also change the default in `config/site.ts`.

## 12. Deploy on Vercel

1. Push this repository to GitHub.
2. In Vercel (project URL: https://editorbundle.vercel.app), choose **Add New → Project**, import the repo, and keep the detected **Next.js** preset. The build command (`next build`) and output need no changes.
3. Add the environment variable `NEXT_PUBLIC_CHECKOUT_URL` once you have it (and `NEXT_PUBLIC_SITE_URL` only for a custom domain).
4. Deploy. Every asset is in `public/`, and no server secrets or API routes are required.

### Analytics (optional, later)

No tracking is installed and no IDs are invented. If you later add Google Analytics, Google Tag Manager or Meta Pixel in `app/layout.tsx`, `lib/analytics.ts` will forward purchase-button clicks as a **click** event (`checkout_cta_click` / `CheckoutCtaClick`) with the button location. It never sends a "Purchase" event, because purchases happen on SuperProfile.

## 13. Details that need owner confirmation

The page uses only the supplied product information. These items are still unknown and were **left out or written carefully**:

- [ ] **Checkout URL:** add `NEXT_PUBLIC_CHECKOUT_URL` when ready.
- [x] **Public domain:** `https://editorbundle.vercel.app` (set `NEXT_PUBLIC_SITE_URL` only if you move to a custom domain).
- [x] **Real preview images:** hero, transitions, LUT before/after, sound effects, VFX (section 9).
- [ ] **Plugins & tools image:** held back. The supplied image names specific paid third-party plugins; add it only if those exact tools are legitimately included and licensed for redistribution.
- [x] **Policy pages:** written in `config/legal.ts`. Review them, especially the 7-day reporting window and the usage terms (whether individual assets carry their own licences).
- [x] **Support email:** ska80ali@gmail.com (`config/site.ts` → `contact.email`).
- [ ] **Course bonus — included or add-on?** The original checkout shows the course as a "bumper offer" checkbox. The page currently presents it as an advertised bonus. Confirm whether it is included at ₹39 or a separate add-on, and adjust `bonus` text in `config/product.ts` if needed.
- [ ] **Course bonus details:** names, modules, language, platform and access period are not stated anywhere.
- [ ] **Delivery method:** how access is delivered (email, link, drive, etc.) is not stated.
- [ ] **Plugins & tools:** specific names, versions and requirements are not stated.
- [ ] **File formats and per-category counts:** not stated. Only the 500GB+ / 1,00,000+ totals are used.
- [ ] **Compatibility:** shown as resources "for multiple editing workflows" with a disclaimer. No universal compatibility is claimed.
- [ ] **Testimonials / social proof:** none are shown. Add only genuine, permissioned reviews.
- [ ] **Price:** ₹39, with a hero comparison price of ₹1,999 (both from the SuperProfile page). Confirm them in `config/product.ts`.
- [ ] **Social links:** add them in `config/site.ts` → `social` if wanted.
