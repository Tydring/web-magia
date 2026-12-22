/**
 * Root layout for the "Conexiones" landing page.
 *
 * Responsibilities:
 * - Loads Google Fonts (`Anton` for poster-scale headings, `Montserrat` for body copy)
 *   and binds them to CSS custom properties (`--font-anton`, `--font-montserrat`).
 * - Declares SEO, OpenGraph, and Twitter card metadata from `lib/show.ts`.
 * - Applies the global `.grain` film-grain and vignette overlay on `<body>`.
 */
import type { Metadata, Viewport } from "next";
import { Anton, Montserrat } from "next/font/google";
import { SHOW_CONFIG, SITE_URL, withBasePath } from "@/lib/show";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-montserrat",
  display: "swap",
});

const ogImagePath = withBasePath("/img/poster-conexiones-960x1280.jpg");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SHOW_CONFIG.metaTitle,
  description: SHOW_CONFIG.metaDescription,
  openGraph: {
    title: SHOW_CONFIG.metaTitle,
    description: SHOW_CONFIG.ogDescription,
    locale: "es_VE",
    type: "website",
    images: [
      {
        url: ogImagePath,
        width: 960,
        height: 1280,
        alt: SHOW_CONFIG.posterAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SHOW_CONFIG.metaTitle,
    description: SHOW_CONFIG.ogDescription,
    images: [ogImagePath],
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${anton.variable} ${montserrat.variable}`}>
      <body className="grain">{children}</body>
    </html>
  );
}
