"use client";

import React from "react";
import { OPEN_CONSENT_EVENT } from "@/lib/analytics";

export const CookieSettingsButton: React.FC<{ className?: string; label?: string }> = ({
  className,
  label = "Cookie settings",
}) => (
  <button
    type="button"
    className={className}
    onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
  >
    {label}
  </button>
);
