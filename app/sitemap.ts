import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://bunli-it.site/", changeFrequency: "monthly", priority: 1 },
    { url: "https://bunli-it.site/resume", changeFrequency: "monthly", priority: 0.7 },
  ];
}
