# Éléphant Rouge — Café Restaurant (Luxembourg)

Modern, luxury-editorial website for **Éléphant Rouge**, a Moroccan, European & Thai café-restaurant in Luxembourg (`2a, Rue Kalchesbruck, L-1852 Luxembourg`).

---

## Highlights

- **Brand-First Editorial Design:** Warm Moroccan-Oriental hospitality aesthetic paired with modern Luxembourg dining, built around the restaurant’s official crimson distressed elephant mark, quatrefoil badge motif, obsidian charcoal, antique gold, and warm ivory tones.
- **Verified Local Assets Only:** Official high-resolution logo, interior hero visual, and 12 verified interior/bar/buffet/terrace photographs downloaded and converted to optimized local WebP assets in `src/assets/` (zero hotlinked Instagram CDN URLs, zero invented stock food photos).
- **Bilingual (FR default / EN):** Clean `FR | EN` switcher in the sticky header with dynamic `<html lang>` updates.
- **Interactive Menu & Take-Away Pricing:** Filterable 8-category menu (`Oriental & Marocain`, `Buffet & Thaï`, `Entrées & Tapas`, `Plats & Grillades`, `Burgers, Wraps & Tacos`, `Pâtes`, `Sandwichs & Take-Away`, `Desserts & Boissons`), dedicated Take-Away filter, EU allergen reference badges, and phone order callout (`+352 24 52 77 12` before `11:00`).
- **Weekend Events & Private Dining:** Dedicated showcase for Friday & Saturday oriental nights (`+352 661 53 76 52`, `@elephant_rouge.lu`) and private events / banquets / business menus with a direct inquiry workflow.
- **Gallery with Keyboard Lightbox:** Lazy-loaded masonry grid with category filters and accessible Lightbox navigation (`Esc`, `←`, `→`).
- **SEO & Structured Data:** French-default meta tags, Open Graph & Twitter cards, logo-derived favicons, `robots.txt`, and `Restaurant` JSON-LD schema.

---

## Tech Stack

- **Framework:** React 19 + TypeScript (strict mode)
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Typography:** Self-hosted `Cormorant Garamond` + `Plus Jakarta Sans` via `@fontsource` (zero external font CDN requests)
- **Icons:** `lucide-react`
- **Linting:** ESLint 9 (`--max-warnings=0`) with strict security rules (`no-console`, `no-eval`, `no-implied-eval`, `no-new-func`)

---

## Project Structure

```text
├── public/                 # Favicons, Open Graph card, robots.txt
├── src/
│   ├── assets/             # Local WebP logo, hero, and 12 gallery photos
│   ├── components/         # Navbar, Footer, Lightbox, InquiryForm, LegalModal, Ornament
│   ├── data/               # Centralized restaurant info, hours, menus, gallery (restaurant.ts)
│   ├── i18n/               # Complete FR / EN translations (translations.ts)
│   ├── sections/           # Hero, Story, Menu, Events, Gallery, Contact
│   ├── types/              # Strict TypeScript interfaces
│   └── utils/              # Client-side input sanitization, validation & safe mailto builder
├── netlify.toml            # Netlify build & HTTP security headers
├── vercel.json             # Vercel HTTP security headers
└── index.html              # SEO meta tags & Restaurant JSON-LD
```

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start local dev server
npm run dev

# 3. Quality checks (zero warnings / zero errors)
npm run lint
npm run typecheck

# 4. Build and preview production bundle
npm run build
npm run preview
```

---

## How to Update Menu, Hours & Photos

All business data is centralized in **[`src/data/restaurant.ts`](src/data/restaurant.ts)**:

1. **Opening Hours:** Edit the `OPENING_HOURS` array in `src/data/restaurant.ts` (and mirror any change in the `openingHoursSpecification` JSON-LD inside `index.html`).
2. **Menu Items & Prices:** Edit `MENU_CATEGORIES` in `src/data/restaurant.ts`. Each dish supports `dineInPrice`, `takeAwayPrice`, `takeAwayOnly`, `allergens`, and bilingual `fr`/`en` text.
3. **Contact Details & Links:** Update `RESTAURANT_INFO` in `src/data/restaurant.ts`.
4. **Adding Dish or Event Photos:** Convert new images to `.webp`, drop them into `src/assets/gallery/`, import them at the top of `src/data/restaurant.ts`, and append entries to `GALLERY_PHOTOS`.

---

## Deployment & Security

### GitHub Pages (Automated via GitHub Actions)

This repository is configured with `base: '/ElephantRouge/'` in `vite.config.ts` and an automated deployment workflow in `.github/workflows/deploy.yml`. Every push to `main` lints, typechecks, builds `dist/`, and deploys to `https://ahmedlaarif.github.io/ElephantRouge/`.

> Ensure **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions** in the GitHub repository settings.

### Vercel / Netlify

Also ready for deployment on **Vercel** (`vercel.json`) or **Netlify** (`netlify.toml`) (update `base: '/'` in `vite.config.ts` if deploying to a root custom domain). Both configurations enforce production HTTP security headers:

- `Content-Security-Policy` (`default-src 'self'`, `script-src 'self'`, `frame-ancestors 'none'`, explicit Google Maps `frame-src` only for the opt-in map embed)
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()`
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`

Additional application security measures:
- Zero third-party trackers or external font/image CDNs loaded by default (Google Maps loads only on explicit click).
- Every external link with `target="_blank"` includes `rel="noopener noreferrer"`.
- Contact/privatisation form includes client-side validation, input sanitization (`src/utils/sanitize.ts`), and an anti-spam honeypot field.
