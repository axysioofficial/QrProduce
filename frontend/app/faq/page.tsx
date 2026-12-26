import React from "react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FAQ_ITEMS, FAQ_PAGE_EXTRA_ITEMS } from "@/components/faqData";
import { PageShell } from "@/components/PageShell";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema, graph, webPageSchema } from "@/lib/schema";
import { PAGE_DATES } from "@/lib/site";

const TITLE = "FAQ";
const DESCRIPTION =
  "Answers to common questions about QrProduce: file formats, sizes, colors, error correction, privacy and why a QR code may not scan.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/faq" });

const ALL_ITEMS = [...FAQ_ITEMS, ...FAQ_PAGE_EXTRA_ITEMS];

const structuredData = graph(
  webPageSchema({
    name: "Frequently Asked Questions",
    description: DESCRIPTION,
    path: "/faq",
    type: "FAQPage",
    dateModified: PAGE_DATES.faq,
  }),
  breadcrumbSchema([{ name: TITLE, path: "/faq" }]),
  faqSchema(ALL_ITEMS),
);

export default function FaqPage() {
  return (
    <PageShell
      title="Frequently Asked Questions"
      intro="Everything about creating, customizing and downloading QR codes with QrProduce."
      schema={structuredData}
    >
      <FaqAccordion items={ALL_ITEMS} idPrefix="faq-page" />
    </PageShell>
  );
}
