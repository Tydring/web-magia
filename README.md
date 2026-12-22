# Rafael Gorrochotegui: Web & Conexiones

Official web repository for **Rafael Gorrochotegui** (magician and mentalist, Caracas, Venezuela).

This repository contains two decoupled web properties plus the full archive of high-resolution client media:

1. **Main Portfolio Site (`index.html` + `img/`)**: Single-file static website for `rafaelgmagia.com` covering bookable live shows, magic classes for kids/teens, biography, gallery, and contact links. Zero dependencies and no build step required.
2. **Conexiones Show Landing (`conexiones-app/`)**: Standalone Next.js 15 + Tailwind CSS v4 + GSAP static landing page for the live theatrical show *Conexiones*. Configured to run **completely on its own at `/`** out of the box, or mounted at `/conexiones` when bundled with the main site via `build.sh`.
3. **Raw Client Media (`assets/`)**: Original high-resolution studio shoots, live show photography, press kit PDFs, client logos, and show flyers (excluded from production deploys so builds stay fast).

---

## Repository Structure

```text
web-magia/
├── index.html             # Main portfolio site (self-contained HTML, CSS, JS)
├── img/                   # Web-optimized images served by index.html (~3.3 MB)
├── conexiones-app/        # Standalone Next.js static app for the Conexiones show
│   ├── app/               # App Router layout, page, global styles, favicon
│   ├── components/Fx.tsx  # GSAP scroll reveals + SVG red-thread engine
│   ├── lib/show.ts        # Single source of truth for show dates, venue, links, credits
│   ├── public/            # Optimized poster, hero eye-crop, and MP4 promo video
│   ├── next.config.mjs    # Static export config (supports root "/" or subpath)
│   └── README.md          # Standalone developer guide for Conexiones
├── assets/                # Raw client originals (press kit, camera photos, flyers)
│   └── README.md          # Media inventory and web-export mapping
├── build.sh               # Combined Netlify build script (main site + /conexiones)
├── netlify.toml           # Netlify build config and HTTP security headers (CSP)
├── CHANGELOG.md           # Version history (v1.0.0 to v2.1.0)
└── README.md              # This handoff guide
```

---

## Quick Start (Local Preview)

### Option A: Preview the Standalone Conexiones App (Recommended for New Standalone Site)

Requires **Node.js 20+**.

```bash
cd conexiones-app
npm install
npm run dev
```

Open `http://localhost:3000`. The app serves at `/` with zero dependency on the main site.

To produce a standalone static build (ready to upload to any static host):

```bash
cd conexiones-app
npm run typecheck
npm run build
# Static HTML/CSS/JS output is generated in conexiones-app/out/
```

### Option B: Preview the Main Portfolio Site (`index.html`)

No installation required. Serve the repository root with any static HTTP server:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`.

### Option C: Build the Combined Site (`rafaelgmagia.com` + `/conexiones`)

This reproduces the exact Netlify production build into `dist/`:

```bash
bash build.sh
npx serve dist
```

---

## Deployment Options

### 1. Deploy Conexiones as Its Own Independent Website (at `/`)

Because `conexiones-app/` uses `output: "export"` and defaults `NEXT_PUBLIC_BASE_PATH` to empty, you can copy `conexiones-app/` into its own repository or point any host directly at that subfolder:

- **Netlify / Vercel / Cloudflare Pages**:
  - Root / Base directory: `conexiones-app`
  - Build command: `npm run build`
  - Publish / Output directory: `out`
  - Environment variables:
    - `NEXT_PUBLIC_BASE_PATH` = *(leave blank for `/`)*
    - `NEXT_PUBLIC_SITE_URL` = `https://your-new-domain.com` *(used for OpenGraph social previews)*

If Conexiones moves to its own domain, update the two `/conexiones/` links in the main site's `index.html` (`.nav-links` and `#navDrawer`) to point to the new URL.

### 2. Deploy the Combined Site on Netlify (Current Setup)

The root `netlify.toml` runs `bash build.sh`, which builds `conexiones-app` with `NEXT_PUBLIC_BASE_PATH=/conexiones` and publishes only `index.html`, `img/`, and `conexiones-app/out` into `dist/`. Raw files in `assets/` are never uploaded to production.

---

## Common Maintenance Tasks

### Update Conexiones Date, Venue, Price, Ticket Link, or Credits
Edit a single file: **`conexiones-app/lib/show.ts`**. Both the rendered page (`app/page.tsx`) and SEO / OpenGraph metadata (`app/layout.tsx`) read from `lib/show.ts`, so nothing falls out of sync.

### Swap the Conexiones Poster or Promo Video
1. Replace `conexiones-app/public/img/poster-conexiones-960x1280.jpg` (3:4 portrait, recommended 960x1280).
2. If the hero background artwork changes, recrop `conexiones-app/public/img/hero-conexiones-ojos-1000x800.jpg` so the midpoint between Rafael's eyes sits at **50% X / 30% Y** (documented inside `conexiones-app/app/page.tsx`).
3. To update the promo video, replace `conexiones-app/public/video/conexiones-promo.mp4` (H.264 + AAC, 720x1280) and its thumbnail `conexiones-app/public/img/conexiones-promo-poster.jpg`.

### Swap Main Site Photos (`index.html`)
Keep high-resolution originals in `assets/` and export compressed web copies into `img/` using the same filenames (see `assets/README.md` for exact slot mappings).

---

## Git Branches

| Branch | Status | Notes |
|---|---|---|
| `main` | **Production** | Live gold/Montserrat main site (`index.html`) + current Conexiones Next.js app (`conexiones-app/`). |
| `exp/new-look` | **Experimental draft** | Unapproved visual redesign of `index.html` ("El Archivo Psicológico", obsidian/brass/serif aesthetic). Preserved for reference; never approved by Rafael. |

---

## Open Items for Next Maintainer

- **Contact forms (`index.html`)**: `#shows-contact` and `#clases-contact` currently submit via `mailto:rafaelgmagia@gmail.com`. Wiring [Netlify Forms](https://docs.netlify.com/forms/setup/), Formspree, or Resend will enable silent server-side delivery.
- **Logo 4 alt text (`index.html`)**: `img/logo-4.webp` is currently labeled `alt="Cliente 4"` until the client confirms the exact brand name.
- **Conexiones testimonials**: A press/quotes section was intentionally omitted because no verified quotes exist yet. Add one between `#reel` and `#cierre` in `conexiones-app/app/page.tsx` once approved quotes arrive.
- **Conexiones standalone domain**: Set `NEXT_PUBLIC_SITE_URL` once a dedicated domain is chosen so WhatsApp/Instagram link previews resolve to the new domain.

See [`CHANGELOG.md`](./CHANGELOG.md) for the full release history.
