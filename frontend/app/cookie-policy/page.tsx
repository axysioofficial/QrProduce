import React from "react";
import { CookieSettingsButton } from "@/components/CookieSettingsButton";
import { InfoSections, type InfoSection } from "@/components/InfoSections";
import { PageShell } from "@/components/PageShell";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";
import { PAGE_DATES } from "@/lib/site";

const TITLE = "Cookie Policy";
const DESCRIPTION =
  "How QrProduce uses browser storage for your theme and cookie choice, and Google Analytics only if you accept.";

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/cookie-policy",
});

const STORAGE_ROWS = [
  {
    key: "qrproduce_theme",
    type: "Local storage",
    purpose: "Remembers whether you chose the light or dark theme.",
    retention: "Until you clear site data",
  },
  {
    key: "qrproduce_consent",
    type: "Local storage",
    purpose: "Remembers whether you accepted or declined analytics.",
    retention: "Until you clear site data",
  },
  {
    key: "_ga, _ga_*",
    type: "Cookie (Google Analytics)",
    purpose: "Distinguishes visitors and sessions so page views and downloads can be counted.",
    retention: "Up to 2 years. Set only after you accept analytics",
  },
];

const SECTIONS: InfoSection[] = [
  {
    title: "1. Cookies and local storage",
    body: [
      "Cookies are small text files that a website saves in your browser. Local storage is a similar browser feature that keeps simple settings on your device. QrProduce uses local storage for your own preferences and, only with your permission, Google Analytics cookies.",
    ],
  },
  {
    title: "2. Analytics (Google Tag Manager and Google Analytics 4)",
    body: [
      "We use Google Tag Manager to load Google Analytics 4. Analytics starts only after you choose \"Accept analytics\" in the cookie banner. If you decline, analytics storage stays denied (Google Consent Mode) and no analytics cookies are set.",
      "When accepted, Google Analytics receives the pages you view, whether you generate or download a QR code, approximate location and device and browser details. The link you enter and the QR code image are never sent to analytics.",
    ],
  },
  {
    title: "3. Fonts",
    body: [
      "The Inter font is bundled with the site at build time, so your browser does not contact Google Fonts to display it.",
    ],
  },
  {
    title: "4. Hosting logs",
    body: [
      "Our hosting providers may process standard request data such as IP address, browser user agent and status codes for security and reliability. This is not related to cookies and is described in the Privacy Policy.",
    ],
  },
  {
    title: "5. Managing your choice",
    body: [
      "You can change your decision at any time with the button below, or from \"Cookie settings\" in the footer. You can also delete cookies and site data in your browser settings. Doing so resets your theme and consent choice and nothing else will break.",
    ],
  },
  {
    title: "6. Updates",
    body: [
      "We may update this policy if our tools change. Updates are published on this page with a new date.",
    ],
  },
];

const structuredData = graph(
  webPageSchema({
    name: TITLE,
    description: DESCRIPTION,
    path: "/cookie-policy",
    dateModified: PAGE_DATES.cookiePolicy,
  }),
  breadcrumbSchema([{ name: TITLE, path: "/cookie-policy" }]),
);

export default function CookiePolicyPage() {
  return (
    <PageShell
      title="Cookie Policy"
      intro="Last updated: December 25, 2026"
      schema={structuredData}
    >
      <div className="space-y-5">
        <InfoSections sections={SECTIONS.slice(0, 2)} />

        <section className="overflow-hidden rounded-2xl border border-brand-border bg-brand-card">
          <div className="border-b border-brand-border px-6 py-4">
            <h2 className="text-lg font-semibold text-brand-text">What is stored on your device</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-brand-bg text-xs uppercase tracking-wider text-brand-muted">
                <tr>
                  <th className="px-6 py-3 font-semibold">Name</th>
                  <th className="px-4 py-3 font-semibold">Type</th>
                  <th className="px-4 py-3 font-semibold">Purpose</th>
                  <th className="px-6 py-3 font-semibold">Retention</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border text-brand-muted">
                {STORAGE_ROWS.map((row) => (
                  <tr key={row.key}>
                    <td className="px-6 py-3 font-mono text-xs text-brand-text">{row.key}</td>
                    <td className="px-4 py-3">{row.type}</td>
                    <td className="px-4 py-3">{row.purpose}</td>
                    <td className="px-6 py-3">{row.retention}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <InfoSections sections={SECTIONS.slice(2)} />
        <CookieSettingsButton className="inline-flex rounded-xl bg-brand-primary px-5 py-3 text-sm font-semibold text-brand-onprimary transition hover:bg-brand-secondary" />
      </div>
    </PageShell>
  );
}
