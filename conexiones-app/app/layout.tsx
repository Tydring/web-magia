import type { Metadata, Viewport } from "next";
import { Anton, Montserrat } from "next/font/google";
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

export const metadata: Metadata = {
  metadataBase: new URL("https://rafaelgmagia.com"),
  title: "Conexiones | Un espectáculo de Rafael Gorrochotegui",
  description:
    "Hay hilos que no se ven. Esta noche, sí. Magia y mentalismo en vivo con Rafael Gorrochotegui. Viernes 4 de diciembre, Teatro Ocho, Las Mercedes, Caracas.",
  openGraph: {
    title: "Conexiones | Un espectáculo de Rafael Gorrochotegui",
    description:
      "Magia y mentalismo en vivo. Viernes 4 de diciembre, Teatro Ocho, Las Mercedes, Caracas.",
    locale: "es_VE",
    type: "website",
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
