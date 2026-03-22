import Image from "next/image";
import type { HeroContent, SiteConfig, I18nLabels } from "@/lib/types";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { fallbackListKey } from "@/lib/listKeys";
import { toSafeExternalHref } from "@/lib/url";

interface HeroProps {
  content: HeroContent;
  config: SiteConfig;
  labels: I18nLabels;
  lang: string;
}

export function Hero({ content, config, labels, lang }: HeroProps) {
  const cvFiles = (config as SiteConfig & { cvFiles?: Record<string, string> })
    .cvFiles;
  const cvHref =
    (cvFiles &&
      (cvFiles[lang] ||
        cvFiles[config.defaultLanguage] ||
        cvFiles.default)) ||
    "";
  const safeCvHref = toSafeExternalHref(cvHref);

  return (
    <header className="pb-5">
      <div className="flex flex-col sm:flex-row sm:items-start gap-6">
        <Image
          src={config.profileImage}
          alt={content.name || config.name}
          width={110}
          height={110}
          priority
          className="rounded-full object-cover w-[110px] h-[110px] ring-2 ring-border"
        />
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              {content.name || config.name}
            </h1>
          <div className="flex items-center gap-2 no-print">
            {safeCvHref && (
              <a
                href={safeCvHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 text-xs font-medium bg-primary text-primary-foreground rounded-md hover:opacity-80 transition-opacity"
              >
                {labels.downloadCv}
              </a>
            )}
            <ThemeToggle ariaLabel={labels.toggleTheme} />
          </div>
          </div>
          <p className="mt-1.5 text-base text-muted-foreground">
            {content.title}
          </p>
          <div className="mt-4 flex items-center gap-3">
            <LanguageSwitcher
              currentLang={lang}
              languages={
                config.availableLanguages?.length
                  ? config.availableLanguages
                  : [lang]
              }
            />
            <span className="w-px h-4 bg-border" />
            {config.socialLinks.map((link, index) => {
              const href = toSafeExternalHref(link.url);
              if (!href) return null;

              return (
                <a
                  key={
                    link.id ||
                    fallbackListKey([link.platform, link.url], index)
                  }
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.platform}
                  className="text-foreground hover:text-muted-foreground transition-colors"
                >
                  <SocialIcon platform={link.platform} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
