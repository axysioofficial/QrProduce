"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React from "react";

export const PENDING_SCROLL_KEY = "qrproduce_scroll_target";

export function scrollToSection(id: string): void {
  if (id === "home") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

interface SectionLinkProps {
  href: string;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  children: React.ReactNode;
}

// Link to a section of the home page ("/#features") that keeps the address bar clean.
// On the home page it smooth-scrolls without adding "#features" to the URL; from other pages it
// goes to "/" and scrolls there. Links without a hash behave like a normal <Link>.
export const SectionLink: React.FC<SectionLinkProps> = ({ href, className, onClick, children }) => {
  const pathname = usePathname();
  const router = useRouter();

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    const hashIndex = href.indexOf("#");
    const isPlainClick =
      !event.defaultPrevented &&
      event.button === 0 &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey;
    if (hashIndex < 0 || !isPlainClick) return;

    const id = href.slice(hashIndex + 1);
    event.preventDefault();

    if (pathname === "/") {
      scrollToSection(id);
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    } else {
      try {
        sessionStorage.setItem(PENDING_SCROLL_KEY, id);
      } catch {
        // Ignore storage errors; user simply lands at the top of the home page.
      }
      router.push("/");
    }
  };

  return (
    <Link href={href} onClick={handleClick} className={className}>
      {children}
    </Link>
  );
};
