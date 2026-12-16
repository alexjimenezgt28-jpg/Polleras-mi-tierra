import type { Metadata, Viewport } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import PageTransition from "@/components/PageTransition";
import { ToastProvider } from "@/components/ToastProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const sitio = process.env["NEXT_PUBLIC_SITE_URL"] ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(sitio),
  title: {
    default: "Polleras de Mi Tierra | Alquiler de polleras típicas",
    template: "%s | Polleras de Mi Tierra",
  },
  description:
    "Alquiler y venta de polleras típicas panameñas. Consulta disponibilidad por fecha, elige tu conjunto y solicita tu prueba con depósito.",
  keywords: [
    "polleras típicas",
    "alquiler de polleras",
    "pollera panameña",
    "traje típico Panamá",
    "polleras de gala",
  ],
  openGraph: {
    type: "website",
    locale: "es_PA",
    siteName: "Polleras de Mi Tierra",
    title: "Polleras de Mi Tierra | Alquiler de polleras típicas",
    description:
      "Bordados, vuelo y color para tu celebración. Consulta disponibilidad y separa tu pollera con depósito.",
    images: [
      {
        url: "/alquiler/montuna-santena-rosa-m.jpg",
        width: 1200,
        height: 630,
        alt: "Pollera típica panameña de Polleras de Mi Tierra",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Polleras de Mi Tierra",
    description: "Alquiler de polleras típicas panameñas con disponibilidad por fecha.",
    images: ["/alquiler/montuna-santena-rosa-m.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#6d1239",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-crema text-tinta">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-vino focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-crema"
        >
          Saltar al contenido
        </a>
        <ToastProvider>
          <PageTransition>{children}</PageTransition>
        </ToastProvider>
      </body>
    </html>
  );
}