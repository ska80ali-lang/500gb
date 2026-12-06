import { site } from "@/config/site";

/** The configured Meta Pixel ID, or null when missing or not a numeric ID. */
export function getMetaPixelId(): string | null {
  const id = site.metaPixelId;
  return /^\d{10,20}$/.test(id) ? id : null;
}

type FbqWindow = Window & { fbq?: (...args: unknown[]) => void };

/** Send a standard Meta Pixel event, if the pixel is loaded. */
export function trackPixel(event: "PageView" | "ViewContent", params?: Record<string, unknown>): void {
  if (typeof window === "undefined") return;
  const { fbq } = window as FbqWindow;
  if (!fbq) return;
  if (params) fbq("track", event, params);
  else fbq("track", event);
}
