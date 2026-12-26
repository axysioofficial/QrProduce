"use client";

import { Check, Copy, Mail, ShieldCheck } from "lucide-react";
import React, { useState } from "react";

const SUPPORT_EMAIL = "support@qrproduce.com";

export const ContactCard: React.FC = () => {
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-6 rounded-2xl border border-brand-border bg-brand-card p-7 shadow-card sm:p-8">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-brand-primary/35 bg-brand-primary/15 text-brand-secondary">
          <Mail className="h-6 w-6" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-brand-text">Direct Email Support</h2>
          <p className="mt-1 text-sm leading-relaxed text-brand-muted">
            Questions, bug reports, or feedback about QrProduce? Send us an email and we will get
            back to you as soon as possible.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-xl border border-brand-border bg-brand-bg p-4 sm:flex-row sm:items-center sm:justify-between">
        <span className="font-mono text-sm font-medium text-brand-text">{SUPPORT_EMAIL}</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void handleCopy()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-brand-border bg-brand-card px-3.5 py-2 text-xs font-semibold text-brand-text transition hover:border-brand-primary"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-brand-text" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Email</span>
              </>
            )}
          </button>
          <a
            href={`mailto:${SUPPORT_EMAIL}?subject=QrProduce%20Inquiry`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-brand-primary px-3.5 py-2 text-xs font-semibold text-brand-onprimary transition hover:bg-brand-secondary hover:text-brand-bg"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Open Mail App</span>
          </a>
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-brand-border bg-brand-bg/60 p-4 text-xs leading-relaxed text-brand-muted">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-secondary" />
        <span>
          Please note that QrProduce does not store submitted URLs or generated QR images, so we
          cannot recover or modify previously generated links.
        </span>
      </div>
    </div>
  );
};
