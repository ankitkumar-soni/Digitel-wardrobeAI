import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { siteConfig } from "@/lib/site";

const manrope = localFont({
  src: "./fonts/manrope-latin.woff2",
  display: "swap",
  variable: "--font-manrope",
  weight: "200 800",
  fallback: ["Arial", "sans-serif"]
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "ClothFit AI | AI Image Generator and Virtual Try-On Platform",
    template: "%s | ClothFit AI"
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "AI image generator",
    "virtual try-on",
    "digital wardrobe",
    "fashion AI",
    "AI outfit generator",
    "before after comparison"
  ],
  authors: [{ name: "ClothFit AI" }],
  creator: "ClothFit AI",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg"
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "ClothFit AI | Realistic AI Virtual Try-On",
    description: siteConfig.description,
    images: [
      {
        url: "/images/hero-tryon.png",
        width: 1200,
        height: 900,
        alt: "ClothFit AI virtual try-on fashion preview"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "ClothFit AI | Realistic AI Virtual Try-On",
    description: siteConfig.description,
    images: ["/images/hero-tryon.png"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  }
};

export const viewport: Viewport = {
  themeColor: "#020617",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={manrope.variable}>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
