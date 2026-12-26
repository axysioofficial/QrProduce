"use client";

import {
  AlertTriangle,
  ArrowLeftRight,
  ClipboardPaste,
  Link2,
  Loader2,
  Palette,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import React from "react";
import { getContrastRatio } from "@/services/qrApi";
import type {
  GeneratedQrData,
  QrCustomization,
  QrErrorCorrectionLevel,
  QrSize,
  QrStyle,
} from "@/types/qr";
import { QrPreviewCard } from "./QrPreviewCard";

interface QrGeneratorSectionProps {
  urlInput: string;
  activeUrl: string;
  customization: QrCustomization;
  qrResult: GeneratedQrData | null;
  isLoading: boolean;
  error: string;
  copiedUrl: boolean;
  onUrlChange: (value: string) => void;
  onClearError: () => void;
  onGenerate: (explicitUrl?: string) => Promise<boolean>;
  onUpdateCustomization: <K extends keyof QrCustomization>(
    key: K,
    value: QrCustomization[K],
  ) => void;
  onSwapColors: () => void;
  onResetCustomization: () => void;
  onNewQr: () => void;
  onCopyUrl: () => Promise<void>;
  onDownload: () => Promise<void>;
  onNotify: (message: string, variant?: "success" | "error" | "info") => void;
}

const COLOR_PRESETS = [
  { name: "Graphite", fg: "#262626", bg: "#FFFFFF" },
  { name: "Inverted", fg: "#FFFFFF", bg: "#000000" },
  { name: "Classic", fg: "#000000", bg: "#FFFFFF" },
  { name: "Soft Grey", fg: "#E5E5E5", bg: "#171717" },
];

const SIZES: QrSize[] = [256, 512, 1024];

const ERROR_LEVELS: { value: QrErrorCorrectionLevel; label: string; detail: string }[] = [
  { value: "L", label: "Low", detail: "~7%" },
  { value: "M", label: "Medium", detail: "~15%" },
  { value: "Q", label: "Quartile", detail: "~25%" },
  { value: "H", label: "High", detail: "~30%" },
];

const STYLES: { value: QrStyle; label: string }[] = [
  { value: "square", label: "Square" },
  { value: "rounded", label: "Rounded" },
  { value: "dots", label: "Dots" },
];

export const QrGeneratorSection: React.FC<QrGeneratorSectionProps> = ({
  urlInput,
  activeUrl,
  customization,
  qrResult,
  isLoading,
  error,
  copiedUrl,
  onUrlChange,
  onClearError,
  onGenerate,
  onUpdateCustomization,
  onSwapColors,
  onResetCustomization,
  onNewQr,
  onCopyUrl,
  onDownload,
  onNotify,
}) => {
  const contrastRatio = getContrastRatio(
    customization.foregroundColor,
    customization.backgroundColor,
  );
  const lowContrast = contrastRatio < 3;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await onGenerate();
  };

  const handlePasteClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (!text.trim()) {
        onNotify("Clipboard is empty.", "info");
        return;
      }
      onUrlChange(text.trim());
      onClearError();
      onNotify("URL pasted from clipboard.", "success");
    } catch {
      onNotify("Clipboard access denied. Paste directly with Ctrl+V.", "error");
    }
  };

  const handleColorTextChange = (
    key: "foregroundColor" | "backgroundColor",
    raw: string,
  ) => {
    const cleaned = raw.startsWith("#") ? raw : `#${raw}`;
    onUpdateCustomization(key, cleaned.slice(0, 7));
  };

  const safePickerValue = (hex: string, fallback: string): string =>
    /^#[0-9a-fA-F]{6}$/.test(hex) ? hex : fallback;

  return (
    <section id="generator" className="scroll-mt-20 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-primary/35 bg-brand-card px-3 py-1 text-xs font-semibold text-brand-secondary">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Interactive Studio
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-brand-text sm:text-4xl">
            Customize &amp; Generate Your QR Code
          </h2>
          <p className="mt-3 text-base text-brand-muted">
            Paste your link, choose your colors, size, style, and error correction level. Your
            preview updates in real time.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-6 rounded-2xl border border-brand-border bg-brand-card p-6 shadow-card sm:p-7 lg:col-span-7"
          >
            <div>
              <div className="mb-2 flex items-center justify-between gap-2">
                <label htmlFor="generator-url-input" className="text-sm font-semibold text-brand-text">
                  Website URL
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void handlePasteClipboard()}
                    className="inline-flex items-center gap-1 rounded-lg border border-brand-border bg-brand-bg px-2.5 py-1 text-xs font-medium text-brand-muted transition hover:border-brand-primary hover:text-brand-text"
                  >
                    <ClipboardPaste className="h-3.5 w-3.5" />
                    <span>Paste</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void onGenerate("https://qrproduce.com")}
                    className="inline-flex items-center gap-1 rounded-lg border border-brand-primary/40 bg-brand-primary/10 px-2.5 py-1 text-xs font-medium text-brand-secondary transition hover:bg-brand-primary/20"
                  >
                    <Sparkles className="h-3 w-3" />
                    <span>Try sample</span>
                  </button>
                </div>
              </div>

              <div className="relative flex items-center">
                <Link2 className="pointer-events-none absolute left-3.5 h-4 w-4 text-brand-muted" />
                <input
                  id="generator-url-input"
                  type="url"
                  value={urlInput}
                  onChange={(e) => {
                    onUrlChange(e.target.value);
                    error ? onClearError() : undefined;
                  }}
                  placeholder="Paste your website URL here (https://example.com)"
                  autoComplete="url"
                  className="h-12 w-full rounded-xl border border-brand-border bg-brand-bg pl-10 pr-10 text-sm text-brand-text placeholder:text-brand-muted/70 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/40"
                />
                {urlInput ? (
                  <button
                    type="button"
                    onClick={() => {
                      onUrlChange("");
                      onClearError();
                    }}
                    aria-label="Clear URL"
                    className="absolute right-2.5 rounded-lg p-1 text-brand-muted transition hover:bg-brand-card hover:text-brand-text"
                  >
                    <X className="h-4 w-4" />
                  </button>
                ) : null}
              </div>

              {error ? (
                <p role="alert" className="mt-2 text-xs font-medium text-brand-text">
                  {error}
                </p>
              ) : (
                <p className="mt-2 text-xs text-brand-muted">
                  Supports valid HTTP and HTTPS links up to 2,048 characters.
                </p>
              )}
            </div>

            <div className="border-t border-brand-border pt-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand-text">
                  <Palette className="h-4 w-4 text-brand-secondary" />
                  QR Colors
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {COLOR_PRESETS.map((preset) => (
                    <button
                      key={preset.name}
                      type="button"
                      onClick={() => {
                        onUpdateCustomization("foregroundColor", preset.fg);
                        onUpdateCustomization("backgroundColor", preset.bg);
                      }}
                      title={`Apply ${preset.name} palette`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-brand-border bg-brand-bg px-2.5 py-1 text-[11px] font-medium text-brand-muted transition hover:border-brand-primary hover:text-brand-text"
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-brand-border"
                        style={{ backgroundColor: preset.fg }}
                      />
                      <span>{preset.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
                <div>
                  <label htmlFor="fg-color-picker" className="mb-1.5 block text-xs font-medium text-brand-muted">
                    Foreground Color
                  </label>
                  <div className="flex items-center gap-2 rounded-xl border border-brand-border bg-brand-bg p-2">
                    <input
                      id="fg-color-picker"
                      type="color"
                      value={safePickerValue(customization.foregroundColor, "#000000")}
                      onChange={(e) => onUpdateCustomization("foregroundColor", e.target.value.toUpperCase())}
                      aria-label="Pick QR foreground color"
                      className="h-8 w-10 cursor-pointer rounded-md border-0 bg-transparent p-0"
                    />
                    <input
                      type="text"
                      value={customization.foregroundColor}
                      onChange={(e) => handleColorTextChange("foregroundColor", e.target.value)}
                      aria-label="Foreground hex color code"
                      className="w-full bg-transparent font-mono text-sm uppercase text-brand-text focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onSwapColors}
                  title="Swap foreground and background colors"
                  aria-label="Swap foreground and background colors"
                  className="inline-flex h-12 items-center justify-center gap-1.5 rounded-xl border border-brand-border bg-brand-bg px-3 text-xs font-medium text-brand-muted transition hover:border-brand-primary hover:text-brand-text"
                >
                  <ArrowLeftRight className="h-4 w-4" />
                  <span className="sm:hidden">Swap Colors</span>
                </button>

                <div>
                  <label htmlFor="bg-color-picker" className="mb-1.5 block text-xs font-medium text-brand-muted">
                    Background Color
                  </label>
                  <div className="flex items-center gap-2 rounded-xl border border-brand-border bg-brand-bg p-2">
                    <input
                      id="bg-color-picker"
                      type="color"
                      value={safePickerValue(customization.backgroundColor, "#FFFFFF")}
                      onChange={(e) => onUpdateCustomization("backgroundColor", e.target.value.toUpperCase())}
                      aria-label="Pick QR background color"
                      className="h-8 w-10 cursor-pointer rounded-md border-0 bg-transparent p-0"
                    />
                    <input
                      type="text"
                      value={customization.backgroundColor}
                      onChange={(e) => handleColorTextChange("backgroundColor", e.target.value)}
                      aria-label="Background hex color code"
                      className="w-full bg-transparent font-mono text-sm uppercase text-brand-text focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {lowContrast ? (
                <div
                  role="note"
                  className="mt-3 flex items-start gap-2 rounded-xl border border-brand-text/30 bg-brand-text/5 px-3.5 py-2.5 text-xs text-brand-text"
                >
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-brand-text" />
                  <span>
                    Low contrast ({contrastRatio.toFixed(1)}:1). Choose a darker foreground and
                    lighter background so cameras can scan reliably.
                  </span>
                </div>
              ) : null}
            </div>

            <div className="grid gap-6 border-t border-brand-border pt-6 sm:grid-cols-2">
              <div>
                <p className="mb-2 text-sm font-semibold text-brand-text">QR Size</p>
                <div className="grid grid-cols-3 gap-2">
                  {SIZES.map((size) => {
                    const active = customization.size === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => onUpdateCustomization("size", size)}
                        className={`rounded-xl border px-2.5 py-2.5 text-xs font-semibold transition ${
                          active
                            ? "border-brand-primary bg-brand-primary/15 text-brand-text"
                            : "border-brand-border bg-brand-bg text-brand-muted hover:border-brand-secondary/50 hover:text-brand-text"
                        }`}
                      >
                        {size} × {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="mb-2 text-sm font-semibold text-brand-text">QR Style</p>
                <div className="grid grid-cols-3 gap-2">
                  {STYLES.map((item) => {
                    const active = customization.style === item.value;
                    return (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => onUpdateCustomization("style", item.value)}
                        className={`rounded-xl border px-2.5 py-2.5 text-xs font-semibold transition ${
                          active
                            ? "border-brand-primary bg-brand-primary/15 text-brand-text"
                            : "border-brand-border bg-brand-bg text-brand-muted hover:border-brand-secondary/50 hover:text-brand-text"
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="border-t border-brand-border pt-6">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-sm font-semibold text-brand-text">Error Correction Level</p>
                <span className="text-xs text-brand-muted">Higher = better damage resilience</span>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {ERROR_LEVELS.map((level) => {
                  const active = customization.errorCorrectionLevel === level.value;
                  return (
                    <button
                      key={level.value}
                      type="button"
                      onClick={() => onUpdateCustomization("errorCorrectionLevel", level.value)}
                      className={`rounded-xl border px-3 py-2.5 text-left transition ${
                        active
                          ? "border-brand-primary bg-brand-primary/15 text-brand-text"
                          : "border-brand-border bg-brand-bg text-brand-muted hover:border-brand-secondary/50 hover:text-brand-text"
                      }`}
                    >
                      <span className="block text-xs font-semibold">{level.label}</span>
                      <span className="block text-[11px] opacity-80">
                        Level {level.value} ({level.detail})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-brand-border pt-6">
              <div className="mb-2 flex items-center justify-between">
                <label htmlFor="margin-slider" className="text-sm font-semibold text-brand-text">
                  Quiet Zone Margin
                </label>
                <span className="rounded-lg border border-brand-border bg-brand-bg px-2.5 py-0.5 font-mono text-xs font-medium text-brand-secondary">
                  {customization.margin} {customization.margin === 1 ? "module" : "modules"}
                </span>
              </div>
              <input
                id="margin-slider"
                type="range"
                min={0}
                max={10}
                step={1}
                value={customization.margin}
                onChange={(e) => onUpdateCustomization("margin", Number(e.target.value))}
                className="qr-range-slider w-full"
              />
              <div className="mt-1.5 flex justify-between text-[11px] text-brand-muted">
                <span>0 (tight)</span>
                <span>2 (recommended)</span>
                <span>10 (wide)</span>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-brand-border pt-6 sm:flex-row">
              <button
                type="submit"
                disabled={isLoading}
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-brand-primary px-6 text-sm font-semibold text-brand-onprimary transition hover:bg-brand-secondary hover:text-brand-bg disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Generating...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    <span>Generate QR Code</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onResetCustomization}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-brand-border bg-brand-bg px-5 text-sm font-medium text-brand-muted transition hover:border-brand-secondary/50 hover:text-brand-text"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Reset</span>
              </button>
            </div>
          </form>

          <div className="lg:col-span-5">
            <QrPreviewCard
              qrResult={qrResult}
              activeUrl={activeUrl}
              customization={customization}
              isLoading={isLoading}
              copiedUrl={copiedUrl}
              onFormatChange={(format) => onUpdateCustomization("format", format)}
              onDownload={onDownload}
              onCopyUrl={onCopyUrl}
              onNewQr={onNewQr}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
