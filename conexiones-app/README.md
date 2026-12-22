# Conexiones: Standalone Landing App

Static Next.js landing page for **"Conexiones"**, the live magic and mentalism production by Rafael Gorrochotegui.

- **Stack**: Next.js 15 (App Router, `output: "export"`), React 19, TypeScript, Tailwind CSS v4, GSAP 3 + ScrollTrigger.
- **Hosting**: 100% static HTML/CSS/JS output in `out/` (no backend server required).
- **Standalone ready**: Defaults to serving at `/`. Can also mount at a subpath (such as `/conexiones`) via `NEXT_PUBLIC_BASE_PATH`.

---

## Quick Start

Requires **Node.js 20+**.

```bash
npm install
npm run dev        # Local dev server at http://localhost:3000
npm run typecheck  # TypeScript strict check (tsc --noEmit)
npm run build      # Static production export into ./out
```

To preview the exported static bundle locally:

```bash
npx serve out
```

---

## Configuration (Environment Variables)

Copy `.env.example` to `.env.local` if you need custom values:

| Variable | Default | Purpose |
|---|---|---|
| `NEXT_PUBLIC_BASE_PATH` | *(empty)* | Leave blank to deploy standalone at `/`. Set to `/conexiones` when bundling under `rafaelgmagia.com/conexiones/`. |
| `NEXT_PUBLIC_SITE_URL` | `https://rafaelgmagia.com` | Canonical origin used to build OpenGraph / Twitter social preview URLs. |

---

## Codebase Map

| File | Responsibility |
|---|---|
| `lib/show.ts` | **Edit here first.** Single source of truth for show date, venue, Ticketplate URL, pricing, copy arrays, credits, and `withBasePath()`. |
| `app/layout.tsx` | Loads Google Fonts (`Anton` + `Montserrat`), configures SEO/OpenGraph metadata and poster share image, applies `.grain` overlay. |
| `app/page.tsx` | All 7 page bands (`#hero`, `#manifiesto`, `#experiencia`, `#show`, `#reel`, `#cierre`, `footer`) and animation data hooks. |
| `components/Fx.tsx` | Client-side GSAP ScrollTrigger animations + dynamic SVG red thread ("el hilo") geometry and behind-element cut masking. |
| `app/globals.css` | Tailwind v4 `@theme` color/font tokens, glow shadows, pure-CSS film grain/vignette, and `prefers-reduced-motion` fallbacks. |
| `next.config.mjs` | Static export config (`output: "export"`, `trailingSlash: true`, optional `basePath`). |
| `public/img/` | Optimized 3:4 show poster, 1000x800 hero eye-crop, and video thumbnail. |
| `public/video/` | Self-hosted 720x1280 H.264/AAC promo video (`conexiones-promo.mp4`). |

---

## Design & Motion Architecture

- **Palette**: Sampled from the official show flyer (`#000000` stage black, `#f0ece4` ivory, and four red intensities `#dd4a3e`, `#f2543f`, `#c1272d`, `#8a2620` defined in `app/globals.css`).
- **Typography**: `Anton` (uppercase display) paired with `Montserrat` (body and metadata).
- **Signature motion ("el hilo")**: Computed in `components/Fx.tsx` from real DOM bounds using a 1:1 pixel SVG `viewBox`. Curves enforce a minimum vertical drop per horizontal pixel (`SWEEP = 1.9`) and 45% bezier control handles so the thread hangs naturally without sharp elbows. When crossing content, a calculated `stroke-dasharray` hides the overlapping span so the thread passes behind text and media. Scroll progress reveals the thread via `#hilo-clip-rect`.
- **Accessibility**: `prefers-reduced-motion: reduce` disables scroll animations and renders the thread statically while still avoiding text overlap on resize.

---

## Deploying Standalone

### Netlify / Vercel / Cloudflare Pages
1. Point the project at `conexiones-app/` (or copy this folder into its own Git repository).
2. Set **Build command** to `npm run build` and **Output directory** to `out`.
3. Set `NEXT_PUBLIC_SITE_URL` to your production domain (leave `NEXT_PUBLIC_BASE_PATH` unset).
4. Optional security headers: if configuring a strict Content-Security-Policy, allow `'self'`, `'unsafe-inline'` (for Next.js static hydration scripts), `https://fonts.googleapis.com`, and `https://fonts.gstatic.com`. All images and video are self-hosted.

### Updating Content for a New Show Date
1. Edit `lib/show.ts` (date strings, `ticketsUrl`, price, credits).
2. Replace `public/img/poster-conexiones-960x1280.jpg` with the new 3:4 flyer.
3. If the hero face/eyes changed, recrop `public/img/hero-conexiones-ojos-1000x800.jpg` with the eye midpoint at `50% X / 30% Y`.
4. Run `npm run typecheck && npm run build` to verify.
