"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { ANALYTICS_ENABLED, trackPageView } from "@/lib/analytics";

// Sends one virtual_page_view per route, including the first load.
export function AnalyticsTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!ANALYTICS_ENABLED) return undefined;
    // Let Next update document.title before reading it.
    const timer = setTimeout(() => trackPageView(pathname), 200);
    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}
