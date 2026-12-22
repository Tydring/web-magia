# Raw Client Media Archive (`assets/`)

This directory stores every original high-resolution photo, press kit PDF, client logo, and show flyer supplied by Rafael Gorrochotegui.

**Important:** Nothing in `assets/` is deployed to production (`build.sh` excludes this folder so deploys stay fast). Live websites serve lightweight web-optimized copies from:
- `img/` (used by `index.html`)
- `conexiones-app/public/img/` and `conexiones-app/public/video/` (used by `conexiones-app`)

---

## Folder Inventory

### `assets/studio-2026/` (7 files)
Teal/smoke composite studio photography (high-resolution originals).
- `CH.jpg`: Front-facing energy-orb hands portrait -> exported to `img/hero-ch.jpg` (main site Hero).
- `DSC_1035.jpg`: Hand reaching toward camera -> exported to `img/clases-4.jpg`.
- `DSC_1040.jpg`: Dramatic side profile -> exported to `img/clases-5.jpg`.
- `DSC_1018.jpg`, `DSC_1018.png`, `DSC_1035CH.jpg`, `DSC_1040CH.jpg`: Additional studio alternates and transparent/composite cuts.

### `assets/press-kit/` (9 files)
Official press kit documents and formal studio portraits.
- `Rafael Gorrochotegui.pdf` & `Biografía Rafael Gorrochotegui.pdf`: Official client press kit and bio PDFs.
- `DSC_0281.jpg`: Full-body 3-piece suit -> exported to `img/bio-shows.jpg`.
- `DSC_0295.jpg`: Mentalist portrait (hand near ear) -> exported to `img/clases-1.jpg`.
- `DSC_0306.jpg`: Seated on stool, hand at temple -> exported to `img/clases-2.jpg` and `img/bio-clases.jpg`.
- `DSC_0309.jpg`: Seated portrait, direct gaze -> exported to `img/clases-3.jpg`.
- `Copy of RAFAEL ALTA-12.jpg`, `-18.jpg`, `-19.jpg`: High-resolution B&W formal portraits.

### `assets/show-photos/` (9 files)
Live performance photography in an intimate library venue.
- Exported to `img/show-1.jpg` through `img/show-8.jpg` for the main site Shows gallery.

### `assets/client-logos/` (6 files)
Original client logo cutouts (WebP).
- Exported to `img/logo-hardrock.webp`, `img/logo-cavep.webp`, `img/logo-farmatodo.webp`, `img/logo-4.webp`, `img/logo-5.webp`, `img/logo-6.webp`.

### `assets/flyers-conexiones/` (7 files)
Chronological archive of *Conexiones* promotional flyers:
- `diciembre-3x4.jpg` (768x1024): **Current active edition** (Viernes 4 de diciembre 2026) -> exported to `conexiones-app/public/img/poster-conexiones-960x1280.jpg`.
- `halloween-3x4.jpg`, `halloween-1x1.jpg`, `halloween-9x16.jpg`: October 31 edition (source of the eyes-only crop `conexiones-app/public/img/hero-conexiones-ojos-1000x800.jpg`).
- `200e32bc-*.JPG`, `2e0fd47f-*.JPG`, `68900c01-*.JPG`: August 2026 original flyer set (portrait, square, story).
