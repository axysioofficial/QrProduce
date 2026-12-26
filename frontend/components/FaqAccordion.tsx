"use client";

import { ChevronDown } from "lucide-react";
import React, { useState } from "react";
import type { FaqItem } from "./faqData";

interface FaqAccordionProps {
  items: FaqItem[];
  idPrefix?: string;
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({ items, idPrefix = "faq" }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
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
              onClick={() => setOpenIndex((prev) => (prev === index ? null : index))}
              aria-expanded={isOpen}
              aria-controls={`${idPrefix}-panel-${index}`}
              id={`${idPrefix}-trigger-${index}`}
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
                id={`${idPrefix}-panel-${index}`}
                role="region"
                aria-labelledby={`${idPrefix}-trigger-${index}`}
                className="border-t border-brand-border/70 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-brand-muted sm:px-6"
              >
                {item.answer}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
};
