import Link from "next/link";
import React from "react";
import { InfoSections, type InfoSection } from "@/components/InfoSections";
import { PageShell } from "@/components/PageShell";
import { SectionLink } from "@/components/SectionLink";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";
import { PAGE_DATES } from "@/lib/site";

const TITLE = "About Us";
const DESCRIPTION =
  "QrProduce is a free online QR code generator. Learn what it does, how it protects your privacy and why it never stores your URLs.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/about" });

const SECTIONS: InfoSection[] = [
  {
    title: "What is QrProduce?",
    body: [
      "QrProduce is a free online tool that turns any website link into a QR code. Paste a URL, adjust the look of the code and download it as a PNG, SVG or JPEG image. There is nothing to install and no account to create.",
      "It is built for anyone who needs a clean, scannable QR code quickly: small business owners printing a menu or flyer, creators sharing a profile link, teachers adding a link to a handout, or developers who just need a code for a project.",
    ],
  },
  {
    title: "What you can do with it",
    body: ["Everything happens on one page, and the preview updates as you change settings."],
    bullets: [
      "Create a QR code from any valid HTTP or HTTPS link.",
      "Choose foreground and background colors with a live contrast warning.",
      "Pick an output size of 256, 512 or 1024 pixels.",
      "Select a module style: square, rounded or dots.",
      "Set the error correction level (Low, Medium, Quartile or High) and the quiet zone margin.",
      "Download as PNG for the web, SVG for print and design tools, or JPEG for small files.",
    ],
  },
  {
    title: "Our approach to privacy",
    body: [
      "QrProduce is stateless. We do not run a database of the links you enter, and we do not keep the images we generate. Your request is validated, turned into an image and returned to your browser. That is the end of it.",
      "You can read the details in our Privacy Policy and Cookie Policy.",
    ],
  },
  {
    title: "Static QR codes, by design",
    body: [
      "Every QR code made with QrProduce is a static code. The destination URL is encoded directly in the image, so the code does not expire, does not depend on our servers to redirect, and keeps working as long as the destination page stays online.",
      "The trade-off is that a static code cannot be edited after you print it. If the destination may change, use a link you control (for example a short link or a page on your own site) as the target.",
    ],
  },
  {
    title: "Contact",
    body: [
      "Have a question, a bug report or an idea? Reach us from the Contact page. We read every message, although we cannot recover or edit codes you generated earlier because we do not store them.",
    ],
  },
];

const structuredData = graph(
  webPageSchema({
    name: TITLE,
    description: DESCRIPTION,
    path: "/about",
    type: "AboutPage",
    dateModified: PAGE_DATES.about,
  }),
  breadcrumbSchema([{ name: TITLE, path: "/about" }]),
);

export default function AboutPage() {
  return (
    <PageShell
      title="About QrProduce"
      intro="A free, fast and private QR code generator."
      schema={structuredData}
    >
      <InfoSections sections={SECTIONS} />
      <div className="mt-8 flex flex-wrap gap-3">
        <SectionLink
          href="/#generator"
          className="inline-flex rounded-xl bg-brand-primary px-5 py-3 text-sm font-semibold text-brand-onprimary transition hover:bg-brand-secondary"
        >
          Create a QR code
        </SectionLink>
        <Link
          href="/contact"
          className="inline-flex rounded-xl border border-brand-border bg-brand-card px-5 py-3 text-sm font-semibold text-brand-text transition hover:border-brand-primary"
        >
          Contact us
        </Link>
      </div>
    </PageShell>
  );
}
