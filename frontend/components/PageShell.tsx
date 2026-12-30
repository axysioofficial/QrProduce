import Link from "next/link";
import React from "react";
import { AdBanner468 } from "@/components/AdBanner468";
import { AdNativeContainer } from "@/components/AdNativeContainer";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { SideAdLayout } from "@/components/SideAdLayout";

interface PageShellProps {
  title: string;
  intro?: string;
  eyebrow?: string;
  backHref?: string;
  backLabel?: string;
  schema: object;
  maxWidth?: "3xl" | "4xl";
  children: React.ReactNode;
}

// Shared layout for content pages (About, FAQ, Blog, legal pages).
export const PageShell: React.FC<PageShellProps> = ({
  title,
  intro,
  eyebrow,
  backHref = "/",
  backLabel = "← Back to QR Generator",
  schema,
  maxWidth = "4xl",
  children,
}) => (
  <div className="flex min-h-screen flex-col bg-brand-bg text-brand-text">
    <JsonLd data={schema} />
    <Navbar />
    <SideAdLayout>
      <main
        className={`mx-auto w-full flex-1 px-4 py-14 sm:px-6 lg:px-8 ${
          maxWidth === "3xl" ? "max-w-3xl" : "max-w-4xl"
        }`}
      >
      <Link href={backHref} className="text-sm font-medium text-brand-secondary hover:underline">
        {backLabel}
      </Link>
      {eyebrow ? (
        <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-brand-secondary">
          {eyebrow}
        </p>
      ) : null}
      <h1
        className={`${eyebrow ? "mt-2" : "mt-4"} text-3xl font-bold tracking-tight sm:text-4xl`}
      >
        {title}
      </h1>
      {intro ? <p className="mt-3 text-base leading-relaxed text-brand-muted">{intro}</p> : null}
      <AdBanner468 className="mt-8 !px-0" />
      <div className="mt-8">{children}</div>
      <AdNativeContainer className="mt-10 !px-0" />
      </main>
    </SideAdLayout>
    <Footer />
  </div>
);
