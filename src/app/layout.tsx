import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://miguelacm.es/tools/images-to-pdf";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Imágenes a PDF Online Gratis — JPG PNG WebP",
    template: "%s | Images to PDF",
  },
  description:
    "Convierte JPG, PNG, WebP a PDF con drag & drop. Ordena las imágenes, elige A4/Letter/tamaño imagen, orientación y márgenes. 100% en el navegador, sin registro.",
  keywords: [
    "imágenes a pdf online gratis",
    "convertir fotos a pdf",
    "jpg a pdf online",
    "png a pdf gratis",
    "webp a pdf convertidor",
    "images to pdf free",
    "convert photos to pdf",
    "jpg to pdf online",
    "merge images into pdf",
    "crear pdf desde imágenes",
  ],
  authors: [{ name: "Miguel Ángel Colorado Marin", url: "https://miguelacm.es" }],
  creator: "Miguel Ángel Colorado Marin",
  openGraph: {
    title: "Imágenes a PDF Online Gratis — JPG PNG WebP",
    description:
      "Convierte JPG, PNG, WebP a PDF con drag & drop. Ordena, elige tamaño de página y genera el PDF. Sin registro. Por MACM.",
    url: SITE_URL,
    siteName: "Images to PDF — MACM",
    type: "website",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    title: "Imágenes a PDF Online Gratis",
    description: "Convierte JPG, PNG, WebP a PDF. Sin registro. Por MACM · miguelacm.es",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="author" href="https://miguelacm.es" />
        <meta name="author" content="Miguel Ángel Colorado Marin" />
        <meta name="copyright" content="Miguel Ángel Colorado Marin — miguelacm.es" />
      </head>
      <body className="antialiased">
        {children}
        <footer className="pb-8 text-center text-xs text-text-muted/40">
          ⚡ por{" "}
          <a
            href="https://miguelacm.es"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted/60 transition-colors hover:text-text-muted underline-offset-2 hover:underline"
          >
            MACM · miguelacm.es
          </a>
          {" · "}
          <a
            href="https://github.com/m-a-c-m/ImagesToPDF"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted/60 transition-colors hover:text-text-muted underline-offset-2 hover:underline"
          >
            Código abierto
          </a>
        </footer>
      </body>
    </html>
  );
}
