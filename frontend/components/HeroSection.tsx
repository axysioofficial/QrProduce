"use client";

import { ArrowRight, CheckCircle2, Link2, ShieldCheck, Sparkles, X } from "lucide-react";
import QRCode from "qrcode";
import React, { useEffect, useState } from "react";
import { validateUrlClient } from "@/services/qrApi";

interface HeroSectionProps {
  urlInput: string;
  onUrlChange: (value: string) => void;
  onGenerate: (explicitUrl?: string) => Promise<boolean>;
}

const DEFAULT_HERO_URL = "https://qrproduce.com";

export const HeroSection: React.FC<HeroSectionProps> = ({
  urlInput,
  onUrlChange,
  onGenerate,
}) => {
  const [heroError, setHeroError] = useState<string>("");
  const [heroSubmitting, setHeroSubmitting] = useState<boolean>(false);
  const [livePreviewUrl, setLivePreviewUrl] = useState<string>(DEFAULT_HERO_URL);
  const [previewDataUrl, setPreviewDataUrl] = useState<string>("");

  useEffect(() => {
    const check = validateUrlClient(urlInput);
    setLivePreviewUrl(check.valid ? check.normalized : DEFAULT_HERO_URL);
  }, [urlInput]);

  useEffect(() => {
    let active = true;
    const renderPreview = async () => {
      try {
        const dataUrl = await QRCode.toDataURL(livePreviewUrl, {
          width: 280,
          margin: 2,
          errorCorrectionLevel: "H",
          color: {
            dark: "#000000",
            light: "#FFFFFF",
          },
        });
        active ? setPreviewDataUrl(dataUrl) : undefined;
      } catch {
        active ? setPreviewDataUrl("") : undefined;
      }
    };

    void renderPreview();
    return () => {
      active = false;
    };
  }, [livePreviewUrl]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const check = validateUrlClient(urlInput);
    if (!check.valid) {
      setHeroError(check.error);
      return;
    }

    setHeroError("");
    setHeroSubmitting(true);
    try {
      const ok = await onGenerate(check.normalized);
      if (ok) {
        document.getElementById("generator")?.scrollIntoView({ behavior: "smooth" });
      }
    } finally {
      setHeroSubmitting(false);
    }
  };

  const handleClear = () => {
    onUrlChange("");
    setHeroError("");
  };

  const displayHost = (() => {
    try {
      return new URL(livePreviewUrl).hostname;
    } catch {
      return "qrproduce.com";
    }
  })();

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-brand-border/60 py-14 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-brand-primary/[0.06] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full bg-brand-secondary/[0.04] blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="lg:col-span-7">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-primary/35 bg-brand-card px-3.5 py-1.5 text-xs font-medium text-brand-secondary">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Free Online QR Code Generator • No Sign-Up Required</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-brand-text sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            Generate Your <span className="text-brand-secondary">QR Code</span> in Seconds
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-brand-muted sm:text-lg">
            Create beautiful, customizable QR codes from any URL. Simply paste your link,
            customize your design and download your QR code instantly.
          </p>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-8 rounded-2xl border border-brand-border bg-brand-card p-2.5 shadow-card"
          >
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <div className="relative flex flex-1 items-center">
                <Link2 className="pointer-events-none absolute left-3.5 h-4 w-4 text-brand-muted" />
                <label htmlFor="hero-url-input" className="sr-only">
                  Website URL
                </label>
                <input
                  id="hero-url-input"
                  type="url"
                  value={urlInput}
                  onChange={(e) => {
                    onUrlChange(e.target.value);
                    heroError ? setHeroError("") : undefined;
                  }}
                  placeholder="Paste your website URL here (https://example.com)"
                  autoComplete="url"
                  className="h-12 w-full rounded-xl bg-brand-bg pl-10 pr-10 text-sm text-brand-text placeholder:text-brand-muted/75 focus:outline-none focus:ring-2 focus:ring-brand-primary"
                />
                {urlInput ? (
                  <button
                    type="button"
                    onClick={handleClear}
                    aria-label="Clear URL input"
                    className="absolute right-2.5 rounded-lg p-1 text-brand-muted transition hover:bg-brand-card hover:text-brand-text"
                  >
                    <X className="h-4 w-4" />
                  </button>
                ) : null}
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleClear}
                  className="h-12 rounded-xl border border-brand-border bg-brand-bg px-4 text-sm font-medium text-brand-muted transition hover:border-brand-secondary/50 hover:text-brand-text sm:hidden"
                >
                  Clear
                </button>
                <button
                  type="submit"
                  disabled={heroSubmitting}
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand-primary px-5 text-sm font-semibold text-brand-onprimary transition hover:bg-brand-secondary hover:text-brand-bg disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none"
                >
                  <span>{heroSubmitting ? "Generating..." : "Generate QR Code"}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </form>

          {heroError ? (
            <p role="alert" className="mt-2.5 text-sm font-medium text-brand-text">
              {heroError}
            </p>
          ) : null}

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-brand-muted sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-brand-secondary" />
              PNG, SVG &amp; JPEG
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-brand-secondary" />
              Up to 1024 × 1024 px
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-brand-secondary" />
              Zero URL Storage
            </span>
          </div>
        </div>

        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div className="relative w-full max-w-sm rounded-3xl border border-brand-border bg-brand-card p-6 shadow-card">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-brand-primary" />
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
                  Live Scannable Preview
                </span>
              </div>
              <span className="rounded-full border border-brand-border bg-brand-bg px-2.5 py-0.5 text-[11px] font-medium text-brand-secondary">
                H • Ready
              </span>
            </div>

            <div className="relative flex aspect-square items-center justify-center rounded-2xl border border-brand-border bg-white p-5">
              {previewDataUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={previewDataUrl}
                  alt={`Scannable QR code for ${livePreviewUrl}`}
                  width={260}
                  height={260}
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="h-10 w-10 animate-spin rounded-full border-2 border-brand-primary border-t-transparent" />
              )}
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl border border-brand-border bg-brand-bg px-3.5 py-2.5">
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-wider text-brand-muted">Target URL</p>
                <p className="truncate text-sm font-medium text-brand-text">{displayHost}</p>
              </div>
              <div className="flex items-center gap-1.5 pl-3">
                <span
                  title="Foreground color"
                  className="h-4 w-4 rounded-full border border-brand-border bg-brand-bg"
                />
                <span
                  title="Background color"
                  className="h-4 w-4 rounded-full border border-brand-border bg-white"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
