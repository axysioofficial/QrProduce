import type { Metadata } from "next";
import Link from "next/link";
import React from "react";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";
import { PAGE_DATES } from "@/lib/site";

const DESCRIPTION =
  "Read the terms and conditions for using QrProduce, the free online QR code generator.";

export const metadata: Metadata = pageMetadata({
  title: "Terms & Conditions",
  description: DESCRIPTION,
  path: "/terms",
});

const structuredData = graph(
  webPageSchema({
    name: "Terms & Conditions",
    description: DESCRIPTION,
    path: "/terms",
    type: "WebPage",
    dateModified: PAGE_DATES.terms,
  }),
  breadcrumbSchema([{ name: "Terms & Conditions", path: "/terms" }]),
);

const SECTIONS = [
  {
    title: "1. Acceptable Use",
    body: "You may use QrProduce to generate QR codes for lawful HTTP and HTTPS URLs. You must not use the service to encode malicious, phishing, deceptive, unlawful, or harmful destinations.",
  },
  {
    title: "2. Ownership & Generated QR Codes",
    body: "Static QR codes generated with QrProduce encode the URL you supply directly. You may download, print, share, and use the generated QR code images for personal or commercial projects.",
  },
  {
    title: "3. Scannability Verification",
    body: "Because custom color combinations, margins, and styles can affect camera readability, you are responsible for testing your downloaded QR code across devices before printing or publishing it widely.",
  },
  {
    title: "4. Service Availability",
    body: "QrProduce is provided free of charge on an \"as is\" and \"as available\" basis. We reserve the right to enforce rate limits, update features, or temporarily interrupt service for maintenance.",
  },
  {
    title: "5. Limitation of Liability",
    body: "QrProduce is not responsible for external websites linked from user-generated QR codes, nor for indirect damages resulting from service interruptions or improper QR code usage.",
  },
];

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-bg text-brand-text">
      <JsonLd data={structuredData} />
      <Navbar />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <Link href="/" className="text-sm font-medium text-brand-secondary hover:underline">
          ← Back to QR Generator
        </Link>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Terms &amp; Conditions</h1>
        <p className="mt-2 text-sm text-brand-muted">
          Effective date: {new Date().getFullYear()}
        </p>

        <div className="mt-8 space-y-5">
          {SECTIONS.map((section) => (
            <section
              key={section.title}
              className="rounded-2xl border border-brand-border bg-brand-card p-6"
            >
              <h2 className="text-lg font-semibold text-brand-text">{section.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-brand-muted">{section.body}</p>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
