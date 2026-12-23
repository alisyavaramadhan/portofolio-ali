import type { MetadataRoute } from "next";
import { getWork } from "@/lib/content";
import { locales } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-23");
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    entries.push({
      url: absoluteUrl(`/${locale}`),
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      alternates: {
        languages: {
          en: absoluteUrl("/en"),
          id: absoluteUrl("/id"),
        },
      },
    });

    entries.push({
      url: absoluteUrl(`/${locale}/work`),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          en: absoluteUrl("/en/work"),
          id: absoluteUrl("/id/work"),
        },
      },
    });

    for (const work of getWork(locale)) {
      const path = `/work/${work.slug}`;
      entries.push({
        url: absoluteUrl(`/${locale}${path}`),
        lastModified,
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: {
          languages: {
            en: absoluteUrl(`/en${path}`),
            id: absoluteUrl(`/id${path}`),
          },
        },
      });
    }
  }

  return entries;
}
