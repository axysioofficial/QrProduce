import { Download, Link2, Palette } from "lucide-react";
import React from "react";

const STEPS = [
  {
    step: "01",
    title: "Paste Your Link",
    description:
      "Enter or paste any valid HTTP or HTTPS website URL into the generator input field.",
    icon: Link2,
  },
  {
    step: "02",
    title: "Customize QR",
    description:
      "Select foreground and background colors, resolution, style, margin, and error correction.",
    icon: Palette,
  },
  {
    step: "03",
    title: "Download QR",
    description:
      "Export your crisp QR code in PNG, SVG, or JPEG format and share it anywhere instantly.",
    icon: Download,
  },
];

export const HowItWorksSection: React.FC = () => (
  <section
    id="how-it-works"
    className="scroll-mt-20 border-t border-brand-border/60 bg-brand-bg py-16 sm:py-20 lg:py-24"
  >
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <span className="text-xs font-semibold uppercase tracking-widest text-brand-secondary">
          Simple Workflow
        </span>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-text sm:text-4xl">
          How It Works
        </h2>
        <p className="mt-3 text-base text-brand-muted">
          Create a scannable, custom-branded QR code in three quick steps without creating an
          account.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {STEPS.map((item) => {
          const Icon = item.icon;
          return (
            <article
              key={item.step}
              className="group relative rounded-2xl border border-brand-border bg-brand-card p-7 transition hover:-translate-y-0.5 hover:border-brand-primary/60"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-brand-primary/35 bg-brand-primary/15 text-brand-secondary">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="font-mono text-2xl font-bold text-brand-border transition group-hover:text-brand-primary/60">
                  {item.step}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-brand-text">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">{item.description}</p>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);
