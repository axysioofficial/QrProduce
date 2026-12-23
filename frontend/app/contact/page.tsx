import type { Metadata } from "next";
import Link from "next/link";
import React from "react";
import { ContactCard } from "@/components/ContactCard";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Reach out to the QrProduce team with questions, feedback, or support inquiries.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-bg text-brand-text">
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        <Link href="/" className="text-sm font-medium text-brand-secondary hover:underline">
          ← Back to QR Generator
        </Link>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Contact Us</h1>
        <p className="mt-3 text-base text-brand-muted">
          Need help with QrProduce or want to share feedback? Reach our team directly below.
        </p>

        <div className="mt-8">
          <ContactCard />
        </div>
      </main>
      <Footer />
    </div>
  );
}
