"use client";

import { ChevronDown } from "lucide-react";
import React, { useState } from "react";
import { FAQ_ITEMS } from "./faqData";

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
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
            Everything you need to know about generating, customizing, and downloading QR codes
            with QrProduce.
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-2xl border transition ${
                  isOpen
                    ? "border-brand-primary/60 bg-brand-card"
                    : "border-brand-border bg-brand-card hover:border-brand-border/90"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleIndex(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  id={`faq-trigger-${index}`}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="text-sm font-semibold text-brand-text sm:text-base">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-brand-secondary transition-transform duration-200 ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                  />
                </button>
                {isOpen ? (
                  <div
                    id={`faq-panel-${index}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${index}`}
                    className="border-t border-brand-border/70 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-brand-muted sm:px-6"
                  >
                    {item.answer}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
