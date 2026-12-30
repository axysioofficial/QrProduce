import type { Metadata } from "next";
import Link from "next/link";
import React from "react";
import { AdBanner468 } from "@/components/AdBanner468";
import { AdNativeContainer } from "@/components/AdNativeContainer";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SideAdLayout } from "@/components/SideAdLayout";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for does not exist.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-bg text-brand-text">
      <Navbar />
      <SideAdLayout>
        <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-20 text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-secondary">
          Error 404
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Page not found</h1>
        <p className="mt-3 text-base text-brand-muted">
          The link may be broken or the page may have moved.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-xl bg-brand-primary px-6 py-3 text-sm font-semibold text-brand-onprimary hover:opacity-90"
        >
          Go to the QR code generator
        </Link>
        <AdBanner468 className="mt-10 !px-0" />
        <AdNativeContainer className="mt-6 !px-0" />
        </main>
      </SideAdLayout>
      <Footer />
    </div>
  );
}
