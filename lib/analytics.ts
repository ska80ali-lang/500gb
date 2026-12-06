/**
 * Analytics hook — intentionally a no-op until an analytics tool is installed.
 *
 * If you later add Google Analytics (gtag) or Google Tag Manager (dataLayer)
 * to app/layout.tsx, CTA clicks are forwarded automatically as a CLICK event.
 * Nothing is sent to the Meta Pixel from here: the landing page sends only
 * PageView and ViewContent, and the SuperProfile checkout sends the rest.
 */

type AnalyticsWindow = Window & {
  gtag?: (command: "event", name: string, params?: Record<string, unknown>) => void;
  dataLayer?: Record<string, unknown>[];
};

export function trackCtaClick(location: string): void {
  if (typeof window === "undefined") return;
  const w = window as AnalyticsWindow;
  const params = { cta_location: location };
  w.gtag?.("event", "checkout_cta_click", params);
  w.dataLayer?.push({ event: "checkout_cta_click", ...params });
}
