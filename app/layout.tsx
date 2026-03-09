import type { Metadata } from "next";
import { Bebas_Neue, Cormorant_Garamond, Space_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Cursor from "@/components/ui/Cursor";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  style: ["normal", "italic"],
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://syloenterprise.com"),
  title: "SYLO ENTERPRISE | Software That Matters",
  description:
    "SYLO ENTERPRISE builds polished, user-first software products. Makers of Fruitful and StudioSync.",
  keywords: [
    "SYLO ENTERPRISE",
    "Fruitful",
    "StudioSync",
    "Nirvik Sharma",
    "software company",
  ],
  openGraph: {
    title: "SYLO ENTERPRISE",
    description: "Crafting products that matter, for people who demand more.",
    url: "https://syloenterprise.com",
    siteName: "SYLO ENTERPRISE",
    images: [{ url: "/images/og-image.png", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SYLO ENTERPRISE",
    description: "Crafting products that matter.",
    images: ["/images/og-image.png"],
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
  other: {
    "theme-color": "#05060A",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${cormorantGaramond.variable} ${spaceMono.variable}`}
    >
      <body className="bg-black text-white antialiased">
        <a
          href="#hero"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10001] focus:bg-gold focus:text-black focus:px-4 focus:py-2 focus:rounded font-mono text-sm"
        >
          Skip to content
        </a>
        <Cursor />
        <Nav />
        <main>{children}</main>
      </body>
    </html>
  );
}
