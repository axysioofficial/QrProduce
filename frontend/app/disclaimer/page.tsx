import React from "react";
import { InfoSections, type InfoSection } from "@/components/InfoSections";
import { PageShell } from "@/components/PageShell";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";
import { PAGE_DATES } from "@/lib/site";

const TITLE = "Disclaimer";
const DESCRIPTION =
  "Important notes about using QrProduce: no warranty, scannability testing, external links and responsible use of QR codes.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/disclaimer" });

const SECTIONS: InfoSection[] = [
  {
    title: "1. General information",
    body: [
      "QrProduce provides a free tool for creating static QR codes from website links. The information and features on this site are offered in good faith for general use.",
    ],
  },
  {
    title: "2. No warranty",
    body: [
      "The service is provided \"as is\" and \"as available\", without warranties of any kind, express or implied. We do not guarantee that the service will be uninterrupted, error-free or suitable for a particular purpose.",
    ],
  },
  {
    title: "3. Test every code before you use it",
    body: [
      "How well a QR code scans depends on its colors, size, margin, error correction level, the print or screen quality and the scanner itself. You are responsible for scanning your final code on several devices before you print it or publish it.",
    ],
    bullets: [
      "Keep strong contrast between the foreground and the background, with the darker color in the foreground.",
      "Leave enough empty margin around the code.",
      "Do not print the code smaller than a scanner can read at its expected distance.",
    ],
  },
  {
    title: "4. External websites",
    body: [
      "A QR code opens whatever link you put into it. QrProduce does not control, review or endorse the websites that generated codes point to, and we are not responsible for their content, availability or security.",
    ],
  },
  {
    title: "5. Responsible use",
    body: [
      "Do not use QrProduce to create codes that lead to malicious, deceptive or unlawful pages. Users are solely responsible for the links they encode and for how the resulting codes are used. See our Terms & Conditions for acceptable use.",
    ],
  },
  {
    title: "6. Limitation of liability",
    body: [
      "To the fullest extent permitted by law, QrProduce is not liable for any loss or damage arising from the use of, or inability to use, the service or the QR codes it generates, including loss caused by a code that does not scan.",
    ],
  },
  {
    title: "7. Changes",
    body: [
      "We may update this disclaimer from time to time. The current version is always the one published on this page.",
    ],
  },
];

const structuredData = graph(
  webPageSchema({
    name: TITLE,
    description: DESCRIPTION,
    path: "/disclaimer",
    dateModified: PAGE_DATES.disclaimer,
  }),
  breadcrumbSchema([{ name: TITLE, path: "/disclaimer" }]),
);

export default function DisclaimerPage() {
  return (
    <PageShell
      title="Disclaimer"
      intro="Last updated: December 25, 2026"
      schema={structuredData}
    >
      <InfoSections sections={SECTIONS} />
    </PageShell>
  );
}
