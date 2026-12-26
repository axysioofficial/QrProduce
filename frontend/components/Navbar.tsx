"use client";

import { Menu, QrCode, X } from "lucide-react";
import React, { useState } from "react";
import { BrandLogo } from "./BrandLogo";
import { SectionLink } from "./SectionLink";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Features", href: "/#features" },
  { label: "FAQ", href: "/faq" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  const toggleMenu = () => setMobileOpen((prev) => !prev);
  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-brand-border/80 bg-brand-bg/90 backdrop-blur-md">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <SectionLink href="/#home" onClick={closeMenu} className="focus:outline-none">
          <BrandLogo />
        </SectionLink>

        <div className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((item) => (
            <SectionLink
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-brand-muted transition hover:text-brand-text"
            >
              {item.label}
            </SectionLink>
          ))}
          <SectionLink
            href="/#generator"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-4 py-2 text-sm font-semibold text-brand-onprimary transition hover:bg-brand-secondary hover:text-brand-bg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
          >
            <QrCode className="h-4 w-4" />
            <span>Generate QR</span>
          </SectionLink>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 md:hidden">
        <ThemeToggle />
        <button
          type="button"
          onClick={toggleMenu}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-brand-border bg-brand-card text-brand-text transition hover:border-brand-primary"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
        </div>
      </nav>

      {mobileOpen ? (
        <div className="border-t border-brand-border bg-brand-card px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <SectionLink
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-brand-muted transition hover:bg-brand-bg hover:text-brand-text"
              >
                {item.label}
              </SectionLink>
            ))}
            <SectionLink
              href="/#generator"
              onClick={closeMenu}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-primary px-4 py-2.5 text-sm font-semibold text-brand-onprimary transition hover:bg-brand-secondary hover:text-brand-bg"
            >
              <QrCode className="h-4 w-4" />
              <span>Generate QR</span>
            </SectionLink>
          </div>
        </div>
      ) : null}
    </header>
  );
};
