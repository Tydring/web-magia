/**
 * Next.js configuration for the "Conexiones" landing page.
 *
 * Deployment modes:
 * - Standalone (default): leave NEXT_PUBLIC_BASE_PATH unset. The static build
 *   in `out/` serves directly from `/` on any static host (Netlify, Vercel,
 *   Cloudflare Pages, GitHub Pages, S3).
 * - Subpath (combined site): set NEXT_PUBLIC_BASE_PATH=/conexiones (used by
 *   the root `build.sh` when bundling inside rafaelgmagia.com/conexiones/).
 *
 * `output: "export"` prerenders the entire app into plain HTML/CSS/JS with no
 * Node server required. `images.unoptimized: true` is required for static export.
 */

const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim() ?? "";
const basePath = rawBasePath.replace(/\/+$/, "");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  ...(basePath ? { basePath } : {}),
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
