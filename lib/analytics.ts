/**
 * Analytics hook — intentionally a no-op until an analytics tool is installed.
 *
 * If you later add Google Analytics (gtag), Google Tag Manager (dataLayer) or
 * Meta Pixel (fbq) to app/layout.tsx, CTA clicks are forwarded automatically
 * as a CLICK event. A click is never a purchase: checkout happens externally,
 * so no "Purchase" event is sent from this site.
 */

type AnalyticsWindow = Window & {
  gtag?: (command: "event", name: string, params?: Record<string, unknown>) => void;
  dataLayer?: Record<string, unknown>[];
  fbq?: (command: "trackCustom", name: string, params?: Record<string, unknown>) => void;
};

export function trackCtaClick(location: string): void {
  if (typeof window === "undefined") return;
  const w = window as AnalyticsWindow;
  const params = { cta_location: location };
  w.gtag?.("event", "checkout_cta_click", params);
  w.dataLayer?.push({ event: "checkout_cta_click", ...params });
  w.fbq?.("trackCustom", "CheckoutCtaClick", params);
}
