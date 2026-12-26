// Single source of truth for the public site URL and shared SEO constants.
// Priority: explicit NEXT_PUBLIC_SITE_URL > Vercel production domain > fallback.
const vercelProductionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  vercelProductionUrl ??
  "https://qrproduce.com"
).replace(/\/+$/, "");

export const SITE_NAME = "QrProduce";

export const SITE_DESCRIPTION =
  "Free QR code generator. Turn any website URL into a custom QR code and download it as PNG, SVG or JPEG. No sign-up, no ads, nothing stored.";

// Last content update per route. Update when the page content actually changes.
export const PAGE_DATES = {
  home: "2026-12-25",
  about: "2026-12-25",
  faq: "2026-12-25",
  blog: "2026-12-25",
  contact: "2026-12-25",
  privacy: "2026-12-25",
  terms: "2026-12-25",
  disclaimer: "2026-12-25",
  cookiePolicy: "2026-12-25",
} as const;

export const SUPPORT_EMAIL = "support@qrproduce.com";

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
