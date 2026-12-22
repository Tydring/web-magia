/**
 * Single source of truth for "Conexiones" event facts, links, and metadata.
 *
 * Update this file whenever a new show date, venue, ticket URL, price, or
 * production credit changes. Both `app/layout.tsx` (SEO / OpenGraph tags) and
 * `app/page.tsx` (rendered page content) read from here so dates and links
 * cannot drift out of sync.
 */

/** Normalized base path ("" in standalone mode, "/conexiones" in subpath mode). */
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH?.trim() ?? "").replace(/\/+$/, "");

/** Canonical site origin used to resolve OpenGraph and social preview URLs. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://rafaelgmagia.com").replace(
  /\/+$/,
  ""
);

/**
 * Prepends the active `BASE_PATH` to a public asset path (e.g. `<video>` sources).
 * Static `next/image` imports already handle `basePath` automatically; plain HTML
 * tags like `<source src=...>` need this helper so they work in both standalone
 * (`/`) and subpath (`/conexiones`) deployments.
 */
export function withBasePath(assetPath: string): string {
  const normalized = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
  return `${BASE_PATH}${normalized}`;
}

export interface ExperiencePillar {
  title: string;
  description: string;
}

export interface ShowDetailRow {
  label: string;
  value: string;
}

/** Core show metadata and booking configuration. */
export const SHOW_CONFIG = {
  title: "Conexiones",
  eyebrow: "Magia y mentalismo en vivo",
  subtitle: "Un espectáculo de Rafael Gorrochotegui",
  metaTitle: "Conexiones | Un espectáculo de Rafael Gorrochotegui",
  metaDescription:
    "Hay hilos que no se ven. Esta noche, sí. Magia y mentalismo en vivo con Rafael Gorrochotegui. Viernes 4 de diciembre, Teatro Ocho, Las Mercedes, Caracas.",
  ogDescription:
    "Magia y mentalismo en vivo. Viernes 4 de diciembre, Teatro Ocho, Las Mercedes, Caracas.",
  heroDateLine: "Viernes 4 de diciembre · Teatro Ocho, Las Mercedes, Caracas",
  /**
   * Ticketplate seat-selection checkout URL.
   * Note: the older `/select/Gold` route stopped working; always link directly
   * to the `?type=seats` checkout URL for the active function.
   */
  ticketsUrl: "https://bp.ticketplate.com/checkout/conexiones-202612041900?type=seats",
  ctaLabel: "Comprar entradas",
  priceShort: "Desde Ref. 15 + fee",
  priceTerms: "Desde Ref. 15 + fee · Ventas finales, sin reembolso",
  posterAlt:
    "Flyer oficial de Conexiones, nueva fecha: Rafael Gorrochotegui con la mano extendida hacia el frente, viernes 4 de diciembre, 7:00 PM, Teatro Ocho",
  promoVideoPath: "/video/conexiones-promo.mp4",
  promoVideoAriaLabel:
    "Video promocional de Conexiones, nueva fecha viernes 4 de diciembre en Teatro Ocho",
  contact: {
    instagramUrl: "https://instagram.com/rafaelgmagia",
    email: "rafaelgmagia@gmail.com",
  },
  copyright: "© 2026 Rafael Gorrochotegui · Caracas, Venezuela",
} as const;

/** Three thematic pillars rendered along the vertical red thread in `#experiencia`. */
export const EXPERIENCE_PILLARS: readonly ExperiencePillar[] = [
  { title: "Asombro", description: "Lo imposible, frente a ti." },
  { title: "Emoción", description: "Momentos que se sienten personales." },
  { title: "Conexión", description: "Sales distinto a como entraste." },
];

/** Event logistics table rendered in `#cierre`. */
export const SHOW_DETAILS: readonly ShowDetailRow[] = [
  { label: "Fecha", value: "Viernes 4 de diciembre de 2026" },
  { label: "Hora", value: "Puertas 6:00 PM · Show 7:00 PM" },
  { label: "Lugar", value: "Teatro Ocho, Las Mercedes" },
  { label: "Duración", value: "Una hora, aproximadamente" },
  { label: "Edad", value: "Mayores de 12 años" },
];

/** Official flyer production credits displayed in the footer. */
export const PRODUCTION_CREDITS = [
  "Una producción de Producciones Dionisíacas",
  "Producción general: Dennys Alexander Ledezma · Asistencia de escena: Christian Corrie",
  "Asistencia general: Rudén Rodríguez · Fotografía, arte e iluminación: Shonny Romero",
] as const;
