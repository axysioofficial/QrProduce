"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ToastMessage, ToastVariant } from "@/types/qr";

export const useToast = () => {
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const dismissToast = useCallback(() => {
    timeoutRef.current ? clearTimeout(timeoutRef.current) : undefined;
    timeoutRef.current = null;
    setToast(null);
  }, []);

  const showToast = useCallback((message: string, variant: ToastVariant = "success") => {
    timeoutRef.current ? clearTimeout(timeoutRef.current) : undefined;
    setToast({ id: Date.now(), message, variant });
    timeoutRef.current = setTimeout(() => {
      setToast(null);
      timeoutRef.current = null;
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      timeoutRef.current ? clearTimeout(timeoutRef.current) : undefined;
    };
  }, []);

  return { toast, showToast, dismissToast };
};
