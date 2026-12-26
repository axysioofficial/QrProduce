"use client";

import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import React from "react";
import type { ToastMessage } from "@/types/qr";

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export const Toast: React.FC<ToastProps> = ({ toast, onDismiss }) => {
  if (!toast) {
    return null;
  }

  const variantClasses =
    toast.variant === "success"
      ? "border-brand-text/40 bg-brand-card text-brand-text"
      : toast.variant === "error"
        ? "border-brand-muted/60 bg-brand-card text-brand-text"
        : "border-brand-primary/40 bg-brand-card text-brand-text";

  const icon =
    toast.variant === "success" ? (
      <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-text" />
    ) : toast.variant === "error" ? (
      <AlertCircle className="h-4 w-4 shrink-0 text-brand-text" />
    ) : (
      <Info className="h-4 w-4 shrink-0 text-brand-secondary" />
    );

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-xl border px-4 py-3 text-sm shadow-card backdrop-blur-md transition-all ${variantClasses}`}
    >
      {icon}
      <p className="font-medium leading-snug">{toast.message}</p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="ml-1 rounded-lg p-1 text-brand-muted transition hover:bg-brand-bg hover:text-brand-text"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
};
