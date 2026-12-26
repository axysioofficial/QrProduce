import type { Metadata } from "next";
import React from "react";
import { FAQ_ITEMS } from "@/components/faqData";
import { HomeClient } from "@/components/HomeClient";
import { JsonLd } from "@/components/JsonLd";
import { graph, organizationSchema, webPageSchema, webSiteSchema } from "@/lib/schema";
import { PAGE_DATES, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const structuredData = graph(
  organizationSchema(),
  webSiteSchema(),
  webPageSchema({
    name: "Free QR Code Generator Online",
    description: SITE_DESCRIPTION,
    path: "/",
    dateModified: PAGE_DATES.home,
  }),
  {
    "@type": "WebApplication",
    "@id": `${SITE_URL}/#app`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    description:
      "Free online QR code generator. Convert any website URL into a customizable QR code and download high-resolution PNG, SVG, and JPEG files instantly.",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    inLanguage: "en",
    isAccessibleForFree: true,
    publisher: { "@id": `${SITE_URL}/#organization` },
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
);

export default function HomePage() {
  return (
    <>
      <JsonLd data={structuredData} />
      <HomeClient />
    </>
  );
}
