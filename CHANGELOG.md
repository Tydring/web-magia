# Changelog

All notable changes to Rafael Gorrochotegui's web properties (`rafaelgmagia.com` and `conexiones-app`) are documented in this file.

## [2.1.0] - 2026-12-22

### Handoff & Standalone Readiness
- **Standalone decoupling (`conexiones-app`)**: Made `basePath` default to `/` so `conexiones-app` builds and deploys cleanly as an independent website without code edits. Combined Netlify builds pass `NEXT_PUBLIC_BASE_PATH=/conexiones` via `build.sh`.
- **Centralized show configuration**: Extracted event facts, Ticketplate URL, pricing, pillar rows, logistics table, and production credits into `conexiones-app/lib/show.ts` as a single source of truth shared by `app/layout.tsx` and `app/page.tsx`.
- **OpenGraph & Twitter previews**: Wired `poster-conexiones-960x1280.jpg` into `app/layout.tsx` metadata and added `NEXT_PUBLIC_SITE_URL` support (`.env.example`).
- **Code & repository cleanup**:
  - Removed unused legacy `conexiones/index.html`, unused `js/three.min.js` (608 KB), unused `InstagramReel.tsx`, dead `.hilo-rama` and `[data-parallax]` GSAP hooks, and unused legacy images.
  - Removed internal AI tooling folders, debug screenshots, research files, and duplicate `.zip` archives (88 MB saved with zero media lost).
  - Reorganized all raw client media (studio shoots, press kit PDFs, live show photos, logos, and flyers) into `assets/` with an inventory (`assets/README.md`).
  - Preserved the unapproved experimental main-site redesign on branch `exp/new-look`.
- **Main site polish (`index.html`)**: Updated footer copyright to 2026, updated client logo alt attributes, tightened CSP in `netlify.toml` for self-hosted media, and added inline Table of Contents and module documentation.
- **Documentation**: Added root `README.md`, updated `conexiones-app/README.md`, added `assets/README.md`, and added thorough inline code documentation across `conexiones-app` and `index.html`.

## [2.0.2] - 2026-11-22

### Conexiones December Show Update
- Updated show date to Viernes 4 de diciembre de 2026 (7:00 PM, doors 6:00 PM, Teatro Ocho, Las Mercedes).
- Updated Ticketplate checkout URL to `conexiones-202612041900?type=seats`.
- Swapped poster to December 4 edition and updated stage assistance credit.
- Replaced third-party Instagram reel embed with self-hosted 720x1280 H.264/AAC promo video (`conexiones-promo.mp4`).

## [2.0.1] - 2026-09-28

### Conexiones Halloween Edition & Hero Refinement
- Updated show date to Sábado 31 de octubre de 2026 with Halloween flyer art and price update (`Desde Ref. 15 + fee`).
- Refined hero backdrop to an eyes-only crop (`hero-conexiones-ojos-1000x800.jpg`) anchored at `50% 30%`.
- Updated Ticketplate links from legacy `/select/Gold` to `?type=seats`.

## [2.0.0] - 2026-08-04

### Conexiones Next.js App ("El Hilo") & Optimized Netlify Build
- Rebuilt `/conexiones` as a static Next.js 15 + Tailwind v4 + GSAP app (`conexiones-app/`) featuring the red flyer palette, Anton display typography, and dynamic SVG thread ("el hilo") that curves cleanly around layout blocks and cuts behind elements.
- Added `build.sh` allowlist bundling so Netlify deploys only served runtime assets instead of raw camera originals.

## [1.1.0] - 2026-07-21

### Main Site Optimization & Polish
- Compressed all main-site images into `img/` (~3.3 MB total vs. ~45 MB raw originals).
- Populated Clases gallery with studio portraits, replaced unicode icons with inline stroke SVGs, fixed Shows gallery row heights, and added `prefers-reduced-motion` support.

## [1.0.0] - 2026-06-21

### Initial Release
- Launched single-page static portfolio (`index.html`) for Rafael Gorrochotegui featuring Hero, Shows, Clases, galleries, biographies, client marquee, contact forms, social links, custom desktop gold cursor, and loader screen.
