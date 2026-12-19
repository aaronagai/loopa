import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { blog, postHref, site } from "@/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/capabilities/`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/story/`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/blog/`, changeFrequency: "weekly", priority: 0.8 },
    ...blog.posts.map((p) => ({
      url: `${site.url}${postHref(p)}/`,
      lastModified: p.date,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
