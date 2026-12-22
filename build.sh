#!/usr/bin/env bash
# ============================================================================
# Combined Netlify build script for rafaelgmagia.com
# ============================================================================
# Builds the Conexiones Next.js app as a static export mounted at /conexiones
# and assembles a lean `dist/` publish folder containing only runtime assets:
#   - dist/index.html        (main portfolio site)
#   - dist/img/              (web-optimized images for main site)
#   - dist/conexiones/       (static Next.js export of conexiones-app)
#
# Raw camera originals in `assets/` and repo docs are intentionally excluded
# from `dist/` so deploys remain fast and lightweight (~16 MB total).
#
# Note: To deploy `conexiones-app` as its own standalone website at `/` instead
# of `/conexiones`, build directly inside `conexiones-app/` with `npm run build`
# (leaving NEXT_PUBLIC_BASE_PATH unset).
# ============================================================================
set -euo pipefail

# 1. Build Conexiones landing as a static export under /conexiones
(
  cd conexiones-app
  npm ci
  NEXT_PUBLIC_BASE_PATH=/conexiones npm run build
)

# 2. Assemble the publish directory (allowlist of served files only)
rm -rf dist
mkdir -p dist
cp index.html dist/
cp -R img dist/img

# 3. Copy the static Conexiones export into /conexiones
cp -R conexiones-app/out dist/conexiones
