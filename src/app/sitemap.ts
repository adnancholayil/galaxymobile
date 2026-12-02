import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/shopData";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date("2026-12-02"),
      changeFrequency: "weekly",
      priority: 1.0,
    },
  ];
}
