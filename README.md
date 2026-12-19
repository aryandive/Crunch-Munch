# Crunch & Munch — Pune

Mobile-first static web application for **Crunch & Munch**, a live food stall and bulk snack event catering brand based in **Pune, Maharashtra, India** (serving Weddings, Corporate Events, Birthday Parties, and Private Gatherings).

## Highlights

- **100% Real Amul Dairy:** Pure Amul Butter for grilling and 100% Amul Cheese for grating—zero synthetic cheese blends or margarine.
- **Zero-Carryover Freshness Policy:** Fresh-batch preparation for every live stall and event bulk order, with surplus stock donated locally in Pune.
- **Live Stalls & Event Bulk Orders:** Book on-site live counters (`Min. 50 Plates` or `Custom Setup`) as well as drop-off party platters and bulk snack boxes.
- **WhatsApp Quick Inquiry Builder:** Interactive builder (`Live Stall Setup`, `Bulk Order / Party Platter`, `Both Stalls + Bulk`, Event Type, Guest Count, Date, Custom Requirements) generating sanitized `wa.me` inquiries.
- **Downloadable Menu & Quantity PDF:** One-tap access to `/downloads/crunch-and-munch-menu.pdf` and a sticky mobile conversion bar (`< 768px`).

## Architecture & Performance

- **Framework:** [Astro](https://astro.build/) (`output: 'static'`, zero React/Vue hydration) + strict TypeScript.
- **Typography:** Self-hosted `@fontsource/fraunces` & `@fontsource/dm-sans` (`0` external font requests).
- **3-World Narrative Scroll:** `editorial` → `daylight` → `street` via CSS custom properties (`src/styles/tokens.css`) and GSAP `ScrollTrigger` (`0.4s ease` theme transitions).
- **Smooth Scroll:** Lenis (`lerp: 0.08`) synced to `gsap.ticker`, enabled exclusively on desktop (`>= 768px`) and disabled on mobile touchscreens and `prefers-reduced-motion`.
- **Ambient WebGL:** Fixed Three.js background canvas (`src/scripts/webgl.ts`) running a single `THREE.Points` draw call, capped DPR (`1.5` mobile / `2` desktop), `webglcontextlost` recovery, and reduced-motion static fallback.
- **Security & SEO:** Strict CSP, HSTS, `X-Frame-Options: DENY`, and immutable asset caching in `vercel.json`; Pune local `FoodEstablishment` / `CateringService` JSON-LD, `robots.txt`, `sitemap.xml`, and `public/og-banner.jpg`.

## Project Structure

```text
├── public/
│   ├── downloads/crunch-and-munch-menu.pdf
│   ├── images/sketches/*.webp
│   ├── favicon.svg
│   ├── og-banner.jpg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   ├── data/site.ts
│   ├── layouts/BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   └── 404.astro
│   ├── scripts/
│   │   ├── scroll.ts
│   │   ├── webgl.ts
│   │   └── whatsapp-builder.ts
│   └── styles/
│       ├── tokens.css
│       └── global.css
├── astro.config.mjs
├── tsconfig.json
└── vercel.json
```

## Local Development & Build

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Type-check & build production static site into dist/
npm run build

# Preview production build locally
npm run preview
```

## Before Going Live

1. Update `whatsappNumber` and `whatsappBaseUrl` in `src/data/site.ts` (`91XXXXXXXXXX`) with your active WhatsApp Business number.
2. Replace `public/downloads/crunch-and-munch-menu.pdf` with your final menu brochure PDF.
3. Deploy the repository directly to Vercel (zero configuration needed; `vercel.json` handles headers and caching).
