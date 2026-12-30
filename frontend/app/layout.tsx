import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import React from "react";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";
import { CookieConsent } from "@/components/CookieConsent";
import { ANALYTICS_ENABLED, GTM_ID } from "@/lib/analytics";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// Consent defaults (denied unless previously accepted) must run before GTM loads.
const GTM_BOOTSTRAP = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
var c='denied';try{if(localStorage.getItem('qrproduce_consent')==='granted')c='granted'}catch(e){}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:c,wait_for_update:500});
gtag('set','ads_data_redaction',true);
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`;

const GOOGLE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "";

const DEFAULT_TITLE = "Free QR Code Generator Online | QrProduce";

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

// Note: canonical URLs are set per page, never here, so new pages cannot inherit "/".
// og:image / twitter:image come from app/opengraph-image.tsx (PNG).
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | QrProduce",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Free QR Code Generator",
    "QR Code Generator Online",
    "URL to QR Code",
    "Website QR Code Generator",
    "QR Code Maker",
    "Generate QR Code Online",
  ],
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: SITE_DESCRIPTION,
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
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('qrproduce_theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}",
          }}
        />
      </head>
      <body suppressHydrationWarning className="min-h-screen bg-brand-bg font-sans text-brand-text antialiased">
        {ANALYTICS_ENABLED ? (
          <>
            <Script id="gtm-bootstrap" strategy="beforeInteractive">
              {GTM_BOOTSTRAP}
            </Script>
            <noscript>
              <iframe
                src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
                height="0"
                width="0"
                style={{ display: "none", visibility: "hidden" }}
              />
            </noscript>
          </>
        ) : null}
        {children}
        <Script
          id="ad-script-afders"
          src="https://afders.org/1/69837921fad8175e461297a32a1b8d24"
          data-cfasync="false"
          strategy="afterInteractive"
        />
        <Script
          id="ad-script-bicea-global"
          src="https://bicea.org/14/cbe0cdddd6d27d8960e49279aca945ec"
          data-cfasync="false"
          strategy="afterInteractive"
        />
        <AnalyticsTracker />
        <CookieConsent />
      </body>
    </html>
  );
}
