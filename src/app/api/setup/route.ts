import { NextRequest, NextResponse } from "next/server";
import { writeFileSync, mkdirSync, existsSync, readFileSync } from "fs";
import { join } from "path";
import {
  SECTION_KEYS,
  enforcePathInside,
  getHeaderContentLength,
  isLoopbackHost,
  isSameOriginRequest,
  normalizeLanguages,
  pickEnabledSections,
  sanitizeExternalUrl,
  sanitizePublicPath,
  toSafeLangCode,
} from "@/lib/validation";

const dataDir = join(process.cwd(), "data");

const MAX_SETUP_JSON_BYTES = 1024 * 1024;
const MAX_TEXT_LENGTH = 160;
const MAX_SEO_DESCRIPTION_LENGTH = 320;

function safeReadJson<T>(path: string): T | null {
  try {
    const raw = readFileSync(path, "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function writeTextFileIfChanged(path: string, nextContent: string) {
  const current = existsSync(path) ? readFileSync(path, "utf-8") : null;

  if (current === nextContent) {
    return false;
  }

  writeFileSync(path, nextContent, "utf-8");
  return true;
}

function writeJsonFileIfChanged(path: string, value: unknown) {
  const next = JSON.stringify(value, null, 2) + "\n";
  return writeTextFileIfChanged(path, next);
}

type SetupContent = Record<string, Record<string, unknown>>;

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" ? (value as Record<string, unknown>) : {};
}

function normalizeText(value: unknown, fallback = "", maxLength = MAX_TEXT_LENGTH) {
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim();
  return trimmed.length > maxLength ? trimmed.slice(0, maxLength) : trimmed;
}

function normalizeEmail(value: unknown) {
  if (typeof value !== "string") return "";
  const email = value.trim();
  if (!email || email.length > 254) return "";
  if (/[\r\n]/.test(email)) return "";
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : "";
}

function normalizeSocialLinks(value: unknown): Array<{ platform: string; url: string }> {
  if (!Array.isArray(value)) return [];

  return value
    .map((item) => {
      const obj = asRecord(item);
      const platform = normalizeText(obj.platform, "", 32).toLowerCase();
      const url = sanitizeExternalUrl(obj.url);
      if (!platform || !url) return null;
      if (!/^[a-z0-9-]+$/i.test(platform)) return null;
      return { platform, url };
    })
    .filter((entry): entry is { platform: string; url: string } => Boolean(entry));
}

function normalizeCvFiles(value: unknown): Record<string, string> {
  const out: Record<string, string> = {};
  const input = asRecord(value);

  for (const [key, rawPath] of Object.entries(input)) {
    const lang = toSafeLangCode(key);
    const filePath = sanitizePublicPath(rawPath);
    if (!lang || !filePath || !filePath.startsWith("/cv/")) continue;
    out[lang] = filePath;
  }

  return out;
}

function ensureSetupAllowed(request: NextRequest): NextResponse | null {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json(
      { error: "Setup only available in development mode" },
      { status: 403 }
    );
  }

  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");

  if (request.method !== "GET") {
    const origin = request.headers.get("origin");
    if (origin && !isSameOriginRequest(origin, host)) {
      return NextResponse.json({ error: "Cross-origin setup request denied" }, { status: 403 });
    }
  }

  const token = process.env.SETUP_TOKEN?.trim();
  if (!token) {
    if (isLoopbackHost(host)) {
      return null;
    }

    return NextResponse.json(
      { error: "SETUP_TOKEN is required for non-local setup access" },
      { status: 401 }
    );
  }

  const headerToken = request.headers.get("x-setup-token")?.trim();
  const urlToken = request.nextUrl.searchParams.get("token")?.trim();

  if (headerToken === token || urlToken === token) {
    return null;
  }

  return NextResponse.json({ error: "Unauthorized setup access" }, { status: 401 });
}

export async function GET(request: NextRequest) {
  const guardResponse = ensureSetupAllowed(request);
  if (guardResponse) {
    return guardResponse;
  }

  try {
    const siteConfigPath = enforcePathInside(dataDir, "site.config.json");
    if (!existsSync(siteConfigPath)) {
      return NextResponse.json({ hasConfig: false }, { status: 200 });
    }

    const siteConfig = safeReadJson<Record<string, unknown>>(siteConfigPath);
    if (!siteConfig) {
      return NextResponse.json({ hasConfig: false }, { status: 200 });
    }

    const languages = normalizeLanguages(siteConfig.availableLanguages);
    const content: SetupContent = {};

    for (const lang of languages) {
      const langContent: Record<string, unknown> = {};
      for (const section of SECTION_KEYS) {
        const sectionPath = enforcePathInside(dataDir, "content", lang, `${section}.json`);
        if (existsSync(sectionPath)) {
          const parsed = safeReadJson<unknown>(sectionPath);
          if (parsed !== null) {
            langContent[section] = parsed;
          }
        }
      }
      content[lang] = langContent;
    }

    const i18nDir = enforcePathInside(dataDir, "i18n");
    const i18n: Record<string, unknown> = {};
    if (existsSync(i18nDir)) {
      for (const lang of languages) {
        const i18nPath = enforcePathInside(i18nDir, `${lang}.json`);
        if (existsSync(i18nPath)) {
          const parsed = safeReadJson<unknown>(i18nPath);
          if (parsed !== null) {
            i18n[lang] = parsed;
          }
        }
      }
    }

    return NextResponse.json(
      {
        hasConfig: true,
        siteConfig,
        content,
        i18n,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Setup GET error:", error);
    return NextResponse.json({ error: "Failed to read configuration" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const guardResponse = ensureSetupAllowed(request);
  if (guardResponse) {
    return guardResponse;
  }

  const contentLength = getHeaderContentLength(request.headers.get("content-length"));
  if (contentLength > MAX_SETUP_JSON_BYTES) {
    return NextResponse.json({ error: "Payload too large" }, { status: 413 });
  }

  try {
    const payload = asRecord(await request.json());

    const languages = normalizeLanguages(payload.languages);
    if (languages.length === 0) {
      return NextResponse.json({ error: "At least one valid language is required" }, { status: 400 });
    }

    const defaultLanguage = toSafeLangCode(payload.defaultLanguage) ?? languages[0];
    const effectiveDefaultLang = languages.includes(defaultLanguage)
      ? defaultLanguage
      : languages[0];

    const name = normalizeText(payload.name);
    const title = normalizeText(payload.title);
    const email = normalizeEmail(payload.email);
    if (!name || !title || !email) {
      return NextResponse.json(
        { error: "name, title and a valid email are required" },
        { status: 400 }
      );
    }

    const socialLinks = normalizeSocialLinks(payload.socialLinks);
    const googleAnalyticsId = normalizeText(payload.googleAnalyticsId, "", 64);
    const enabledSections = pickEnabledSections(payload.enabledSections);

    const lightThemePaletteId = normalizeText(payload.lightThemePaletteId, "light-default", 64);
    const darkThemePaletteId = normalizeText(payload.darkThemePaletteId, "dark-default", 64);

    const profileImage =
      sanitizePublicPath(payload.profileImage) && String(payload.profileImage).startsWith("/images/")
        ? String(payload.profileImage)
        : "/images/profile.jpg";

    const favicon = sanitizePublicPath(payload.faviconPath) || "/favicon.ico";
    const cvFiles = normalizeCvFiles(payload.cvFiles);

    const contentInput = asRecord(payload.content);
    const content: SetupContent = {};
    for (const lang of languages) {
      const langInput = asRecord(contentInput[lang]);
      const next: Record<string, unknown> = {};
      for (const section of SECTION_KEYS) {
        const rawSection = langInput[section];
        next[section] = rawSection && typeof rawSection === "object" ? rawSection : undefined;
      }
      content[lang] = next;
    }

    const siteConfig = {
      name,
      title,
      email,
      profileImage,
      favicon,
      defaultLanguage: effectiveDefaultLang,
      availableLanguages: languages,
      enabledSections,
      socialLinks,
      analytics: {
        googleAnalyticsId,
      },
      cvFiles,
      theme: {
        lightThemePaletteId,
        darkThemePaletteId,
      },
    };

    const siteConfigPath = enforcePathInside(dataDir, "site.config.json");
    writeJsonFileIfChanged(siteConfigPath, siteConfig);

    const envContent = [
      `NEXT_PUBLIC_LANGUAGES=${languages.join(",")}`,
      `NEXT_PUBLIC_DEFAULT_LANG=${effectiveDefaultLang}`,
      `NEXT_PUBLIC_SITE_URL=https://yourdomain.com`,
      `NEXT_PUBLIC_GA_ID=${googleAnalyticsId}`,
    ].join("\n");

    writeTextFileIfChanged(join(process.cwd(), ".env.local"), envContent + "\n");

    for (const lang of languages) {
      const langDir = enforcePathInside(dataDir, "content", lang);
      if (!existsSync(langDir)) {
        mkdirSync(langDir, { recursive: true });
      }

      const defaultTemplates: Record<string, object> = {
        hero: {
          name,
          title,
          cvButtonText: "Download CV",
        },
        about: { description: "" },
        experience: { items: [] },
        education: { items: [] },
        skills: { categories: [] },
        projects: { items: [] },
        certifications: { items: [] },
        contact: {
          heading: "Let's work together",
          emailLabel: "Email",
          linkedinLabel: "LinkedIn",
          copyright: `© ${new Date().getFullYear()} ${name}`,
        },
      };

      for (const section of SECTION_KEYS) {
        const filePath = enforcePathInside(langDir, `${section}.json`);
        const sectionData =
          content[lang] && content[lang][section]
            ? content[lang][section]
            : defaultTemplates[section];

        writeJsonFileIfChanged(filePath, sectionData);
      }
    }

    const i18nDir = enforcePathInside(dataDir, "i18n");
    if (!existsSync(i18nDir)) {
      mkdirSync(i18nDir, { recursive: true });
    }

    const seoDescriptions = asRecord(payload.seoDescriptions);
    for (const lang of languages) {
      const i18nPath = enforcePathInside(i18nDir, `${lang}.json`);
      const existing = safeReadJson<Record<string, unknown>>(i18nPath) || {};
      const seoFromPayload = normalizeText(
        seoDescriptions[lang],
        "",
        MAX_SEO_DESCRIPTION_LENGTH
      );

      const base: Record<string, unknown> = {
        about: existing.about ?? "About",
        experience: existing.experience ?? "Experience",
        education: existing.education ?? "Education",
        skills: existing.skills ?? "Skills",
        projects: existing.projects ?? "Projects",
        certifications: existing.certifications ?? "Certifications",
        downloadCv: existing.downloadCv ?? "Download CV",
        toggleTheme: existing.toggleTheme ?? "Toggle theme",
      };

      const nextSeoDescription =
        seoFromPayload ||
        (typeof existing.seoDescription === "string"
          ? normalizeText(existing.seoDescription, "", MAX_SEO_DESCRIPTION_LENGTH)
          : `${name} - Personal resume and portfolio website`);

      const next = {
        ...base,
        ...existing,
        seoDescription: nextSeoDescription,
      };

      writeJsonFileIfChanged(i18nPath, next);
    }

    writeFileSync(join(process.cwd(), ".installed"), new Date().toISOString(), "utf-8");

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Setup error:", error);
    return NextResponse.json({ error: "Failed to save configuration" }, { status: 500 });
  }
}
