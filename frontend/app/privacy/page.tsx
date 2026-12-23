import type { Metadata } from "next";
import Link from "next/link";
import React from "react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how QrProduce handles privacy. QR codes are generated dynamically without storing your URLs or personal data.",
  alternates: { canonical: "/privacy" },
};

const SECTIONS = [
  {
    title: "1. Zero URL Storage",
    body: "QrProduce generates static QR codes dynamically on demand. We do not use a database to store the URLs you enter, your customization preferences, or the QR code images returned to your browser.",
  },
  {
    title: "2. Stateless API Processing",
    body: "When you generate a QR code, your request is validated in memory, converted into the requested PNG, SVG, or JPEG image format, and returned directly in the response. No account, login, or personal profile is required.",
  },
  {
    title: "3. Security & Rate Limiting",
    body: "To keep the service reliable and prevent abuse, our API applies standard rate limiting based on request volume and validates that submitted links strictly use HTTP or HTTPS protocols.",
  },
  {
    title: "4. Hosting & Standard Logs",
    body: "Standard web hosting providers (such as Vercel and Render) may temporarily process technical request metadata such as IP address, browser user agent, and HTTP status codes for security and uptime monitoring.",
  },
  {
    title: "5. Policy Updates",
    body: "We may update this Privacy Policy occasionally to reflect technical or legal changes. Continued use of QrProduce indicates acceptance of the latest published version.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-bg text-brand-text">
      <Navbar />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <Link href="/" className="text-sm font-medium text-brand-secondary hover:underline">
          ← Back to QR Generator
        </Link>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Privacy Policy</h1>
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
