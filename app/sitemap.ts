import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, changeFrequency: "weekly", priority: 1 },
    ...site.policies.map((p) => ({ url: `${site.url}${p.href}`, changeFrequency: "yearly" as const, priority: 0.3 })),
  ];
}
