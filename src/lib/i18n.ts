import type { Lang } from "./types";
import { getSiteConfig } from "./data";

export function getLanguages(): Lang[] {
  try {
    const config = getSiteConfig();
    if (Array.isArray(config.availableLanguages) && config.availableLanguages.length > 0) {
      return config.availableLanguages as Lang[];
    }
  } catch {
    // Fallback to env-based configuration if site.config.json is not available yet
  }

  const langs = process.env.NEXT_PUBLIC_LANGUAGES || "en";
  return langs.split(",").map((l) => l.trim()) as Lang[];
}

export function getDefaultLang(): Lang {
  try {
    const config = getSiteConfig();
    if (config.defaultLanguage) {
      return config.defaultLanguage as Lang;
    }
  } catch {
    // Ignore and fall back to env / languages
  }

  return (
    (process.env.NEXT_PUBLIC_DEFAULT_LANG as Lang | undefined) ||
    getLanguages()[0] ||
    ("en" as Lang)
  );
}

export function isValidLang(lang: string): lang is Lang {
  return getLanguages().includes(lang);
}

export function getSiteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL || "https://localhost:3000";
}
