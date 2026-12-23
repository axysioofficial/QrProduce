import React from "react";
import { FAQ_ITEMS } from "@/components/faqData";
import { HomeClient } from "@/components/HomeClient";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://qrproduce.com").replace(
  /\/+$/,
  "",
);

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "QrProduce",
      url: SITE_URL,
      description:
        "Free online QR code generator. Convert any website URL into a customizable QR code and download high-resolution PNG, SVG, and JPEG files instantly.",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      featureList: [
        "Instant QR Generation",
        "Custom QR Colors",
        "High Resolution Downloads (256, 512, 1024 px)",
        "PNG, SVG and JPEG Formats",
        "No Registration Required",
        "Stateless Private Generation",
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HomeClient />
    </>
  );
}
