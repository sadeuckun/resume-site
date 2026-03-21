import { NextRequest, NextResponse } from "next/server";
import { writeFileSync, mkdirSync, existsSync, readFileSync } from "fs";
import { join } from "path";

const dataDir = join(process.cwd(), "data");

function safeReadJson<T>(path: string): T | null {
  try {
    const raw = readFileSync(path, "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function writeTextFileIfChanged(path: string, nextContent: string) {
  const current =
    existsSync(path) ? readFileSync(path, "utf-8") : null;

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

function ensureSetupAllowed(request: NextRequest): NextResponse | null {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json(
      { error: "Setup only available in development mode" },
      { status: 403 }
    );
  }

  const token = process.env.SETUP_TOKEN;
  if (!token) {
    return null;
  }

  const headerToken = request.headers.get("x-setup-token");
  const urlToken = request.nextUrl.searchParams.get("token");

  if (headerToken === token || urlToken === token) {
    return null;
  }

  return NextResponse.json(
    { error: "Unauthorized setup access" },
    { status: 401 }
  );
}

export async function GET(request: NextRequest) {
  const guardResponse = ensureSetupAllowed(request);
  if (guardResponse) {
    return guardResponse;
  }

  try {
    const siteConfigPath = join(dataDir, "site.config.json");
    if (!existsSync(siteConfigPath)) {
      return NextResponse.json({ hasConfig: false }, { status: 200 });
    }

    const siteConfig = safeReadJson<Record<string, unknown>>(siteConfigPath);
    if (!siteConfig) {
      return NextResponse.json({ hasConfig: false }, { status: 200 });
    }

    const languages = (siteConfig.availableLanguages as string[]) || [];
    const sections = [
      "hero",
      "about",
      "experience",
      "education",
      "skills",
      "projects",
      "certifications",
      "contact",
    ];

    const content: SetupContent = {};

    for (const lang of languages) {
      const langContent: Record<string, unknown> = {};
      for (const section of sections) {
        const sectionPath = join(dataDir, "content", lang, `${section}.json`);
        if (existsSync(sectionPath)) {
          const parsed = safeReadJson<unknown>(sectionPath);
          if (parsed !== null) {
            langContent[section] = parsed;
          }
        }
      }
      content[lang] = langContent;
    }

    const i18nDir = join(dataDir, "i18n");
    const i18n: Record<string, unknown> = {};
    if (existsSync(i18nDir)) {
      for (const lang of languages) {
        const i18nPath = join(i18nDir, `${lang}.json`);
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
    return NextResponse.json(
      { error: "Failed to read configuration" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const guardResponse = ensureSetupAllowed(request);
  if (guardResponse) {
    return guardResponse;
  }

  try {
    const data = await request.json();
    const content: SetupContent = data.content || {};

    // Generate site.config.json
    const siteConfig = {
      name: data.name,
      title: data.title,
      email: data.email,
      profileImage: data.profileImage || "/images/profile.jpg",
      favicon: data.faviconPath || "/favicon.ico",
      defaultLanguage: data.defaultLanguage,
      availableLanguages: data.languages,
      enabledSections: data.enabledSections,
      socialLinks: (data.socialLinks || []).filter(
        (l: { url: string }) => l.url
      ),
      analytics: {
        googleAnalyticsId: data.googleAnalyticsId || "",
      },
      cvFiles: data.cvFiles || {},
      theme: {
        lightThemePaletteId: data.lightThemePaletteId || "light-default",
        darkThemePaletteId: data.darkThemePaletteId || "dark-default",
      },
    };

    writeJsonFileIfChanged(join(dataDir, "site.config.json"), siteConfig);

    // Generate .env.local
    const envContent = [
      `NEXT_PUBLIC_LANGUAGES=${data.languages.join(",")}`,
      `NEXT_PUBLIC_DEFAULT_LANG=${data.defaultLanguage}`,
      `NEXT_PUBLIC_SITE_URL=https://yourdomain.com`,
      `NEXT_PUBLIC_GA_ID=${data.googleAnalyticsId || ""}`,
    ].join("\n");

    writeTextFileIfChanged(join(process.cwd(), ".env.local"), envContent + "\n");

    // Ensure content directories exist for each language
    for (const lang of data.languages) {
      const langDir = join(dataDir, "content", lang);
      if (!existsSync(langDir)) {
        mkdirSync(langDir, { recursive: true });
      }

      const sections = [
        "hero",
        "about",
        "experience",
        "education",
        "skills",
        "projects",
        "certifications",
        "contact",
      ];

      const defaultTemplates: Record<string, object> = {
        hero: {
          name: data.name,
          title: data.title,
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
          copyright: `© ${new Date().getFullYear()} ${data.name}`,
        },
      };

      for (const section of sections) {
        const filePath = join(langDir, `${section}.json`);
        const sectionData =
          content[lang] && content[lang][section]
            ? content[lang][section]
            : defaultTemplates[section];

        writeJsonFileIfChanged(filePath, sectionData);
      }
    }

    // Ensure i18n files exist for each language and update SEO descriptions
    const i18nDir = join(dataDir, "i18n");
    if (!existsSync(i18nDir)) {
      mkdirSync(i18nDir, { recursive: true });
    }
    for (const lang of data.languages) {
      const i18nPath = join(i18nDir, `${lang}.json`);
      const existing =
        safeReadJson<Record<string, unknown>>(i18nPath) || {};
      const seoFromPayload =
        data.seoDescriptions && data.seoDescriptions[lang];

      const base: Record<string, unknown> = {
        about: existing.about ?? "About",
        experience: existing.experience ?? "Experience",
        education: existing.education ?? "Education",
        skills: existing.skills ?? "Skills",
        projects: existing.projects ?? "Projects",
        certifications: existing.certifications ?? "Certifications",
        downloadCv:
          existing.downloadCv ?? "Download CV",
        toggleTheme:
          existing.toggleTheme ?? "Toggle theme",
      };

      const nextSeoDescription =
        typeof seoFromPayload === "string" && seoFromPayload.trim().length > 0
          ? seoFromPayload
          : typeof existing.seoDescription === "string"
          ? (existing.seoDescription as string)
          : `${data.name} - Personal resume and portfolio website`;

      const next = {
        ...base,
        ...existing,
        seoDescription: nextSeoDescription,
      };

      writeJsonFileIfChanged(i18nPath, next);
    }

    // Create .installed marker
    writeFileSync(join(process.cwd(), ".installed"), new Date().toISOString(), "utf-8");

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Setup error:", error);
    return NextResponse.json(
      { error: "Failed to save configuration" },
      { status: 500 }
    );
  }
}
