import type { Metadata } from "next";
import { IBM_Plex_Sans, IBM_Plex_Serif } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const plexSerif = IBM_Plex_Serif({
  variable: "--font-plex-serif",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.agence-traduction-juridique.fr"),
  title: {
    default: "ATJ - Agence de Traduction Juridique | Traducteurs Assermentés",
    template: "%s | ATJ",
  },
  description:
    "ATJ, votre agence de traduction juridique spécialisée. Traducteurs assermentés, traductions certifiées conformes de documents officiels, contrats et actes juridiques en plus de 30 langues.",
  keywords: [
    "traduction juridique",
    "traducteur assermenté",
    "traduction assermentée",
    "traduction certifiée",
    "agence traduction juridique",
    "traduction document officiel",
    "traduction légale",
  ],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://www.agence-traduction-juridique.fr",
    siteName: "ATJ - Agence de Traduction Juridique",
    title: "ATJ - Agence de Traduction Juridique | Traducteurs Assermentés",
    description:
      "Traductions juridiques certifiées par des traducteurs assermentés. Documents officiels, contrats, actes notariés en plus de 30 langues.",
    images: [
      {
        url: "/images/og-image.webp",
        width: 1200,
        height: 675,
        alt: "ATJ - Agence de Traduction Juridique",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.agence-traduction-juridique.fr",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${plexSans.variable} ${plexSerif.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Script
          src="https://mesure.timevo.io/api/script.js"
          data-site-id="85053396b559"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
