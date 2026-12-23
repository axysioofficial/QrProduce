import {
  FileImage,
  Maximize2,
  Palette,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UserCheck,
  Zap,
} from "lucide-react";
import React from "react";

const FEATURES = [
  {
    title: "Instant QR Generation",
    description:
      "Convert any valid website URL into a sharp, scannable QR code in milliseconds.",
    icon: Zap,
  },
  {
    title: "Free QR Code Generator",
    description:
      "Create and download unlimited static QR codes completely free with no hidden paywalls.",
    icon: Sparkles,
  },
  {
    title: "Custom QR Colors",
    description:
      "Match your brand palette with custom foreground, background colors, and contrast alerts.",
    icon: Palette,
  },
  {
    title: "High Resolution Downloads",
    description:
      "Export crisp QR codes at 256×256, 512×512, or print-ready 1024×1024 resolution.",
    icon: Maximize2,
  },
  {
    title: "Multiple Download Formats",
    description:
      "Download your generated QR code directly in PNG, scalable SVG, or lightweight JPEG.",
    icon: FileImage,
  },
  {
    title: "Mobile Friendly",
    description:
      "Designed mobile-first so you can create, preview, and download QR codes from any screen.",
    icon: Smartphone,
  },
  {
    title: "No Registration Required",
    description:
      "Start immediately with zero sign-up forms, no email verification, and no account needed.",
    icon: UserCheck,
  },
  {
    title: "Secure QR Generation",
    description:
      "Strict URL validation, rate limiting, and stateless generation without storing your links.",
    icon: ShieldCheck,
  },
];

export const FeaturesSection: React.FC = () => (
  <section
    id="features"
    className="scroll-mt-20 border-t border-brand-border/60 bg-brand-bg py-16 sm:py-20 lg:py-24"
  >
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <span className="text-xs font-semibold uppercase tracking-widest text-brand-secondary">
          Built for Speed &amp; Reliability
        </span>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-text sm:text-4xl">
          Everything You Need in a QR Code Maker
        </h2>
        <p className="mt-3 text-base text-brand-muted">
          Practical customization and high-quality exports without bloat, ads, or mandatory
          accounts.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((feature) => {
          const Icon = feature.icon;
          return (
            <article
              key={feature.title}
              className="rounded-2xl border border-brand-border bg-brand-card p-6 transition hover:-translate-y-0.5 hover:border-brand-primary/50"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-brand-primary/30 bg-brand-primary/15 text-brand-secondary">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold text-brand-text">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                {feature.description}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);
