"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { OPEN_CONSENT_EVENT, getStoredConsent, saveConsent } from "@/lib/analytics";

export const CookieConsent: React.FC = () => {
  const [visible, setVisible] = useState<boolean>(false);

  // Client-only (after mount) so server HTML and hydration stay identical.
  useEffect(() => {
    if (getStoredConsent() === null) setVisible(true);
    const open = () => setVisible(true);
    window.addEventListener(OPEN_CONSENT_EVENT, open);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, open);
  }, []);

  if (!visible) return null;

  const choose = (granted: boolean) => {
    saveConsent(granted);
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-2xl rounded-2xl border border-brand-border bg-brand-bg p-4 shadow-card sm:p-5"
    >
      <p className="text-[13px] leading-relaxed text-brand-muted">
        We use Google Analytics to understand which pages and tools are useful. It only runs if you
        accept. Your theme choice stays on your device either way.{" "}
        <Link href="/cookie-policy" className="font-semibold text-brand-text underline">
          Cookie Policy
        </Link>
      </p>
      <div className="mt-3 flex flex-wrap justify-end gap-2">
        <button
          type="button"
          onClick={() => choose(false)}
          className="rounded-xl border border-brand-border px-4 py-2 text-[13px] font-semibold text-brand-text transition hover:border-brand-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
        >
          Decline
        </button>
        <button
          type="button"
          onClick={() => choose(true)}
          className="rounded-xl bg-brand-primary px-4 py-2 text-[13px] font-semibold text-brand-onprimary transition hover:bg-brand-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg"
        >
          Accept analytics
        </button>
      </div>
    </div>
  );
};
