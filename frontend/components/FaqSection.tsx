import React from "react";
import { FaqAccordion } from "./FaqAccordion";
import { FAQ_ITEMS } from "./faqData";

export const FaqSection: React.FC = () => (
  <section
    id="faq"
    className="scroll-mt-20 border-t border-brand-border/60 bg-brand-bg py-16 sm:py-20 lg:py-24"
  >
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <span className="text-xs font-semibold uppercase tracking-widest text-brand-secondary">
          Got Questions?
        </span>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-text sm:text-4xl">
          Frequently Asked Questions
        </h2>
        <p className="mt-3 text-base text-brand-muted">
          Everything you need to know about generating, customizing, and downloading QR codes with
          QrProduce.
        </p>
      </div>

      <FaqAccordion items={FAQ_ITEMS} idPrefix="home-faq" />
    </div>
  </section>
);
