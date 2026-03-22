import type { SiteConfig, I18nLabels } from "@/lib/types";
import { getSiteUrl } from "@/lib/i18n";
import { toSafeExternalHref } from "@/lib/url";

interface JsonLdProps {
  config: SiteConfig;
  lang: string;
  labels: I18nLabels;
}

export function JsonLd({ config, lang, labels }: JsonLdProps) {
  const siteUrl = getSiteUrl();

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: config.name,
    jobTitle: config.title,
    email: config.email,
    url: `${siteUrl}/${lang}`,
    image: config.profileImage
      ? `${siteUrl}${config.profileImage}`
      : undefined,
    sameAs: config.socialLinks
      .map((l) => toSafeExternalHref(l.url))
      .filter((url): url is string => Boolean(url)),
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${config.name} | ${config.title}`,
    description: labels.seoDescription,
    url: `${siteUrl}/${lang}`,
    inLanguage: lang,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
