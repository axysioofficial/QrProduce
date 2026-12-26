"use client";

import {
  Check,
  Copy,
  Download,
  Loader2,
  QrCode,
  RefreshCw,
} from "lucide-react";
import React from "react";
import type { GeneratedQrData, QrCustomization, QrFormat } from "@/types/qr";

interface QrPreviewCardProps {
  qrResult: GeneratedQrData | null;
  activeUrl: string;
  customization: QrCustomization;
  isLoading: boolean;
  copiedUrl: boolean;
  onFormatChange: (format: QrFormat) => void;
  onDownload: () => Promise<void>;
  onCopyUrl: () => Promise<void>;
  onNewQr: () => void;
}

const FORMATS: { value: QrFormat; label: string; hint: string }[] = [
  { value: "png", label: "PNG", hint: "Best for web" },
  { value: "svg", label: "SVG", hint: "Crisp vector" },
  { value: "jpeg", label: "JPEG", hint: "Small file" },
];

export const QrPreviewCard: React.FC<QrPreviewCardProps> = ({
  qrResult,
  activeUrl,
  customization,
  isLoading,
  copiedUrl,
  onFormatChange,
  onDownload,
  onCopyUrl,
  onNewQr,
}) => {
  const hasQr = Boolean(qrResult?.imageData);

  return (
    <div className="rounded-2xl border border-brand-border bg-brand-card p-6 shadow-card lg:sticky lg:top-24">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-brand-text">QR Preview</h3>
          <p className="text-xs text-brand-muted">
            Updates automatically when you adjust settings
          </p>
        </div>
        {hasQr ? (
          <span className="rounded-full border border-brand-text/30 bg-brand-text/5 px-2.5 py-1 text-xs font-medium text-brand-text">
            Ready
          </span>
        ) : (
          <span className="rounded-full border border-brand-border bg-brand-bg px-2.5 py-1 text-xs font-medium text-brand-muted">
            Waiting
          </span>
        )}
      </div>

      <div
        className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl border border-brand-border p-6 transition-colors"
        style={{ backgroundColor: hasQr ? customization.backgroundColor : "rgb(var(--brand-card))" }}
      >
        {hasQr && qrResult ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={qrResult.imageData}
            alt={`Generated QR code for ${qrResult.originalUrl}`}
            className={`h-full w-full max-w-[300px] max-h-[300px] object-contain transition-opacity ${
              isLoading ? "opacity-40" : "opacity-100"
            }`}
          />
        ) : (
          <div className="flex flex-col items-center justify-center px-6 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-dashed border-brand-border bg-brand-card text-brand-secondary">
              <QrCode className="h-8 w-8" />
            </div>
            <p className="text-sm font-medium text-brand-text">Your QR code will appear here</p>
            <p className="mt-1.5 text-xs leading-relaxed text-brand-muted">
              Enter any valid website URL on the left and click Generate QR Code.
            </p>
          </div>
        )}

        {isLoading ? (
          <div
            role="status"
            aria-live="polite"
            className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-brand-bg/55 backdrop-blur-[2px]"
          >
            <Loader2 className="h-8 w-8 animate-spin text-brand-secondary" />
            <span className="text-xs font-semibold text-brand-text">Updating QR code...</span>
          </div>
        ) : null}
      </div>

      <div className="mt-5 space-y-4">
        <div className="rounded-xl border border-brand-border bg-brand-bg p-3.5">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-wider text-brand-muted">
                Original URL
              </p>
              <p className="mt-0.5 truncate text-sm font-medium text-brand-text">
                {activeUrl || "No URL generated yet"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => void onCopyUrl()}
              disabled={!activeUrl}
              aria-label="Copy original URL"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-brand-border bg-brand-card px-3 py-1.5 text-xs font-medium text-brand-text transition hover:border-brand-primary disabled:cursor-not-allowed disabled:opacity-40"
            >
              {copiedUrl ? (
                <>
                  <Check className="h-3.5 w-3.5 text-brand-text" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 text-xs">
          <div className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-bg px-3 py-2.5">
            <span className="text-brand-muted">Foreground</span>
            <span className="inline-flex items-center gap-1.5 font-mono font-medium text-brand-text">
              <span
                className="h-3.5 w-3.5 rounded border border-brand-border"
                style={{ backgroundColor: customization.foregroundColor }}
              />
              {customization.foregroundColor.toUpperCase()}
            </span>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-bg px-3 py-2.5">
            <span className="text-brand-muted">Background</span>
            <span className="inline-flex items-center gap-1.5 font-mono font-medium text-brand-text">
              <span
                className="h-3.5 w-3.5 rounded border border-brand-border"
                style={{ backgroundColor: customization.backgroundColor }}
              />
              {customization.backgroundColor.toUpperCase()}
            </span>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-bg px-3 py-2.5">
            <span className="text-brand-muted">Size</span>
            <span className="font-medium text-brand-text">
              {customization.size} × {customization.size}
            </span>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-bg px-3 py-2.5">
            <span className="text-brand-muted">Style / ECC</span>
            <span className="font-medium capitalize text-brand-text">
              {customization.style} • {customization.errorCorrectionLevel}
            </span>
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-brand-muted">
            Download Format
          </p>
          <div className="grid grid-cols-3 gap-2">
            {FORMATS.map((item) => {
              const selected = customization.format === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => onFormatChange(item.value)}
                  className={`rounded-xl border px-3 py-2.5 text-center transition ${
                    selected
                      ? "border-brand-primary bg-brand-primary/15 text-brand-text"
                      : "border-brand-border bg-brand-bg text-brand-muted hover:border-brand-secondary/50 hover:text-brand-text"
                  }`}
                >
                  <span className="block text-sm font-semibold">{item.label}</span>
                  <span className="block text-[11px] opacity-80">{item.hint}</span>
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={() => void onDownload()}
          disabled={!hasQr || isLoading}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-primary px-5 text-sm font-semibold text-brand-onprimary shadow-glow transition hover:bg-brand-secondary hover:text-brand-bg disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
        >
          <Download className="h-4 w-4" />
          <span>Download QR Code ({customization.format.toUpperCase()})</span>
        </button>

        {hasQr ? (
          <button
            type="button"
            onClick={onNewQr}
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-brand-border bg-brand-bg px-4 text-xs font-semibold text-brand-muted transition hover:border-brand-secondary/50 hover:text-brand-text"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Generate Another QR Code</span>
          </button>
        ) : null}
      </div>
    </div>
  );
};
