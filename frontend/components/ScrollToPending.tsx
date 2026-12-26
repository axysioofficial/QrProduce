"use client";

import { useEffect } from "react";
import { PENDING_SCROLL_KEY, scrollToSection } from "./SectionLink";

// Runs on the home page: finishes a scroll requested from another page, and cleans a "#section"
// that arrived from an external/new-tab link so the URL stays "/".
export const ScrollToPending: React.FC = () => {
  useEffect(() => {
    let pending: string | null = null;
    try {
      pending = sessionStorage.getItem(PENDING_SCROLL_KEY);
    } catch {
      pending = null;
    }
    const id = pending || window.location.hash.replace("#", "");
    if (!id) return undefined;

    const timer = setTimeout(() => {
      scrollToSection(id);
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
      try {
        sessionStorage.removeItem(PENDING_SCROLL_KEY);
      } catch {
        // Ignore storage errors
      }
    }, 80);
    return () => clearTimeout(timer);
  }, []);

  return null;
};
