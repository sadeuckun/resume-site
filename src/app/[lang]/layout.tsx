import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSiteConfig, getI18nLabels } from "@/lib/data";
import { getLanguages, getSiteUrl, isValidLang } from "@/lib/i18n";
import { LangSetter } from "@/components/ui/LangSetter";

export async function generateStaticParams() {
  return getLanguages().map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const config = getSiteConfig();
  const labels = getI18nLabels(lang);
  const siteUrl = getSiteUrl();

  const title = `${config.name} | ${config.title}`;
  const description = labels.seoDescription;

  return {
    title,
    description,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: `/${lang}`,
      languages: Object.fromEntries(
        config.availableLanguages.map((l) => [l, `/${l}`])
      ),
    },
    openGraph: {
      title,
      description,
      url: `/${lang}`,
      siteName: config.name,
      locale: lang,
      type: "website",
      images: config.profileImage ? [{ url: config.profileImage }] : [],
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isValidLang(lang)) {
    notFound();
  }

  return (
    <>
      <LangSetter lang={lang} />
      {children}
    </>
  );
}
