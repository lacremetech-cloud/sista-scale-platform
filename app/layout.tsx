import type { Metadata, Viewport } from "next";
import { Sora, Inter, Caveat } from "next/font/google";
import "./globals.css";

// Sora est disponible jusqu'au poids 800 via Google Fonts / next/font
// (l'axe Sora plafonne à 800). Les titres utilisent 800 (font-extrabold).
const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sista Scale — L'incubateur pour construire ton agence de génération de leads",
  description:
    "Sista Scale accompagne une femme dans la construction, de zéro, de sa propre agence de services digitaux : copywriting, tunnel de vente, publicité Meta, prospection et closing. Apprendre, appliquer, produire — en 30 jours.",
};

export const viewport: Viewport = {
  themeColor: "#07040D",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${sora.variable} ${inter.variable} ${caveat.variable}`}
    >
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
