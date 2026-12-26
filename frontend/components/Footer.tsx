import React from "react";
import { BrandLogo } from "./BrandLogo";
import { SectionLink } from "./SectionLink";
import { CookieSettingsButton } from "./CookieSettingsButton";

const FOOTER_PRODUCT_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Features", href: "/#features" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "FAQ", href: "/faq" },
];

const FOOTER_COMPANY_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

const FOOTER_LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Cookie Policy", href: "/cookie-policy" },
];

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-brand-border bg-brand-footer">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <SectionLink href="/#home" className="inline-flex">
              <BrandLogo />
            </SectionLink>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-brand-muted">
              Free online QR code generator built for speed, privacy, and customization. Convert
              any website URL into high-resolution PNG, SVG, or JPEG QR codes instantly.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-6 md:justify-items-end">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-text">
                Product
              </h3>
              <ul className="mt-4 space-y-2.5">
                {FOOTER_PRODUCT_LINKS.map((link) => (
                  <li key={link.href}>
                    <SectionLink
                      href={link.href}
                      className="text-sm text-brand-muted transition hover:text-brand-secondary"
                    >
                      {link.label}
                    </SectionLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-text">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5">
                {FOOTER_COMPANY_LINKS.map((link) => (
                  <li key={link.href}>
                    <SectionLink
                      href={link.href}
                      className="text-sm text-brand-muted transition hover:text-brand-secondary"
                    >
                      {link.label}
                    </SectionLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-text">
                Legal
              </h3>
              <ul className="mt-4 space-y-2.5">
                {FOOTER_LEGAL_LINKS.map((link) => (
                  <li key={link.href}>
                    <SectionLink
                      href={link.href}
                      className="text-sm text-brand-muted transition hover:text-brand-secondary"
                    >
                      {link.label}
                    </SectionLink>
                  </li>
                ))}
                <li>
                  <CookieSettingsButton className="text-sm text-brand-muted transition hover:text-brand-secondary" />
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-brand-border/70 pt-6 text-xs text-brand-muted sm:flex-row">
          <p>© {currentYear} QrProduce. All rights reserved.</p>
          <p>Stateless generation • No URLs stored • No account required</p>
        </div>
      </div>
    </footer>
  );
};
