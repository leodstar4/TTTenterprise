import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

// Display / titulos: grotesca geometrica de caracter.
const fontDisplay = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

// Cuerpo: texto tranquilo y legible.
const fontBody = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

// Mono: etiquetas, numeros y detalles de "ingenieria".
const fontMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  // TODO: reemplazar por el dominio real en produccion.
  metadataBase: new URL("https://tigersecurity.mx"),
  title: "Tiger Security — Ciberseguridad y desarrollo web seguro",
  description:
    "Ciberseguridad y desarrollo web seguro para PyMEs: auditorias, hardening y sitios construidos con seguridad desde el diseno.",
  openGraph: {
    title: "Tiger Security — Ciberseguridad y desarrollo web seguro",
    description:
      "Ciberseguridad y desarrollo web seguro para PyMEs: auditorias, hardening y sitios construidos con seguridad desde el diseno.",
    locale: "es_MX",
    type: "website",
    // TODO: reemplazar por una imagen Open Graph real (1200x630) de la marca.
    images: [
      {
        url: "/og-placeholder.png",
        width: 1200,
        height: 630,
        alt: "Tiger Security",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${fontDisplay.variable} ${fontBody.variable} ${fontMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
