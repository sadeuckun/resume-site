import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/i18n";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/setup/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
