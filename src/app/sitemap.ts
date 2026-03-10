import type { MetadataRoute } from "next";
import { getSiteConfig } from "@/lib/data";
import { getSiteUrl } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const config = getSiteConfig();
  const siteUrl = getSiteUrl();

  return config.availableLanguages.map((lang) => ({
    url: `${siteUrl}/${lang}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: lang === config.defaultLanguage ? 1 : 0.8,
  }));
}
