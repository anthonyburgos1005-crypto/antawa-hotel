import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { Proveedores } from "@/components/Proveedores";
import { site } from "@/config/site";
import "@/styles/globals.css";

const titulos = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500"], variable: "--fuente-titulos", display: "swap" });
const textos = Manrope({ subsets: ["latin"], variable: "--fuente-textos", display: "swap" });

export const metadata: Metadata = {
  // Solo el dominio: Next añade la subcarpeta de GitHub Pages por su cuenta.
  metadataBase: new URL(new URL(site.url).origin),
  title: { default: "Antawa Lifestyle Hotel | Hotel en Moquegua, Perú", template: "%s | Antawa Lifestyle Hotel" },
  description: site.descripcion,
  alternates: { canonical: site.url },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: site.url,
    siteName: site.nombreCompleto,
    title: "Antawa Lifestyle Hotel, Moquegua",
    description: site.descripcion,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#081d22", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-PE" className={`${titulos.variable} ${textos.variable}`} data-scroll-behavior="smooth">
      <body>
        <Proveedores>{children}</Proveedores>
      </body>
    </html>
  );
}
