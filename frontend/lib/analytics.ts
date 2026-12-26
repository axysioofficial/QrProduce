// Thin wrapper around the GTM dataLayer. Tags (GA4 etc.) are configured inside GTM.
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "";
export const ANALYTICS_ENABLED = /^GTM-[A-Z0-9]{4,}$/.test(GTM_ID);

export const CONSENT_KEY = "qrproduce_consent";
export const OPEN_CONSENT_EVENT = "qrproduce:open-consent";

type DataLayerWindow = Window & { dataLayer?: unknown[] };

function getDataLayer(): unknown[] | null {
  if (!ANALYTICS_ENABLED || typeof window === "undefined") return null;
  const w = window as DataLayerWindow;
  w.dataLayer = w.dataLayer || [];
  return w.dataLayer;
}

export function trackEvent(event: string, params: Record<string, unknown> = {}): void {
  getDataLayer()?.push({ event, ...params });
}

// SPA route changes. GTM trigger: Custom Event "virtual_page_view".
export function trackPageView(pagePath: string): void {
  trackEvent("virtual_page_view", {
    page_path: pagePath,
    page_location: window.location.href,
    page_title: document.title,
  });
}

export function getStoredConsent(): string | null {
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
}

export function saveConsent(granted: boolean): void {
  try {
    localStorage.setItem(CONSENT_KEY, granted ? "granted" : "denied");
  } catch {
    // Ignore storage errors
  }
  const layer = getDataLayer();
  if (layer) {
    // Consent commands must be pushed as an `arguments` object, exactly like gtag().
    (function gtag(..._args: unknown[]) {
      // eslint-disable-next-line prefer-rest-params
      layer.push(arguments);
    })("consent", "update", { analytics_storage: granted ? "granted" : "denied" });
  }
}
