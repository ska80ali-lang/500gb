/**
 * SITE CONFIGURATION — brand, navigation, policy routes, contact and social.
 */

function normaliseSiteUrl(raw: string | undefined): string {
  const fallback = "https://editorbundle.vercel.app";
  if (!raw) return fallback;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") return fallback;
    return url.origin;
  } catch {
    return fallback;
  }
}

export const site = {
  brand: "Creator Editor Bundle",
  /** Public site address used for canonical URL, sitemap and social cards. Defaults to https://editorbundle.vercel.app; override with NEXT_PUBLIC_SITE_URL (e.g. a custom domain). */
  url: normaliseSiteUrl(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined),
  ),
  seo: {
    title: "The 500GB Creator Editor Bundle | Video Editing Assets",
    description:
      "Explore a large collection of video editing resources, including transitions, LUTs, sound effects, VFX overlays and more, in one creator-focused bundle.",
  },

  nav: [
    { label: "What’s Inside", href: "#inside" },
    { label: "Benefits", href: "#benefits" },
    { label: "Compatibility", href: "#compatibility" },
    { label: "FAQs", href: "#faq" },
  ],

  /**
   * Policy pages. These routes currently show a clearly marked placeholder.
   * Replace the content in app/(policies)/… or point `href` to your own policy URLs.
   */
  policies: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Refund Policy", href: "/refund-policy" },
  ],

  /** Add a public support email or URL here when available. Leave empty to hide. */
  contact: {
    email: "",
    url: "",
  },

  /** Add social profile links when available, e.g. { label: "Instagram", href: "https://…" }. */
  social: [] as { label: string; href: string }[],
} as const;
