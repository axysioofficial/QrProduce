import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import React from "react";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://qrproduce.com").replace(
  /\/+$/,
  "",
);

const GOOGLE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "";

export const viewport: Viewport = {
  themeColor: "#0F172A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Free QR Code Generator Online | QrProduce",
    template: "%s | QrProduce",
  },
  description:
    "Generate free QR codes online with QrProduce. Convert any website URL into a QR code, customize colors and download high-quality PNG, SVG and JPEG QR codes instantly.",
  keywords: [
    "Free QR Code Generator",
    "QR Code Generator Online",
    "URL to QR Code",
    "Website QR Code Generator",
    "QR Code Maker",
    "Generate QR Code Online",
  ],
  applicationName: "QrProduce",
  authors: [{ name: "QrProduce" }],
  creator: "QrProduce",
  publisher: "QrProduce",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "QrProduce",
    title: "Free QR Code Generator Online | QrProduce",
    description:
      "Generate free QR codes online with QrProduce. Convert any website URL into a QR code, customize colors and download high-quality PNG, SVG and JPEG QR codes instantly.",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "QrProduce - Free Online QR Code Generator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free QR Code Generator Online | QrProduce",
    description:
      "Convert any website URL into a customizable QR code and download PNG, SVG, or JPEG instantly with QrProduce.",
    images: ["/og-image.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: GOOGLE_VERIFICATION ? { google: GOOGLE_VERIFICATION } : undefined,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} dark`}>
      <body suppressHydrationWarning className="min-h-screen bg-brand-bg font-sans text-brand-text antialiased">
        {children}
      </body>
    </html>
  );
}
