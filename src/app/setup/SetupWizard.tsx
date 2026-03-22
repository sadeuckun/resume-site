"use client";

import { useEffect, useRef, useState } from "react";
import type { FormData, SetupContentState } from "./types";
import type { ThemePaletteId } from "../../theme/palettes";
import { PersonalInfoStep } from "./steps/PersonalInfoStep";
import { SocialLinksStep } from "./steps/SocialLinksStep";
import { LanguagesStep } from "./steps/LanguagesStep";
import { ThemeStep } from "./steps/ThemeStep";
import { SectionsStep } from "./steps/SectionsStep";
import { ReviewStep } from "./steps/ReviewStep";
import { ContentStep } from "./steps/ContentStep";
import { getSetupLabels, type SetupUiLang } from "./i18n";

const PLATFORMS = [
  "github",
  "linkedin",
  "medium",
  "youtube",
  "x",
  "instagram",
  "dribbble",
  "behance",
  "stackoverflow",
  "devto",
  "website",
];

const SECTIONS_ORDER: { key: string }[] = [
  { key: "hero" },
  { key: "about" },
  { key: "experience" },
  { key: "education" },
  { key: "skills" },
  { key: "projects" },
  { key: "certifications" },
  { key: "contact" },
];

const BASE_STEP_KEYS = [
  "personalInfo",
  "socialLinks",
  "languages",
  "theme",
  "sections",
  "reviewAndSave",
] as const;

type BaseStepKey = (typeof BASE_STEP_KEYS)[number];

const DEFAULT_LIGHT_PALETTE_ID: ThemePaletteId = "light-default";
const DEFAULT_DARK_PALETTE_ID: ThemePaletteId = "dark-default";

const initialData: FormData = {
  name: "",
  title: "",
  email: "",
  profileImage: "/images/profile.jpg",
  socialLinks: [{ platform: "github", url: "" }],
  languages: ["en", "tr"],
  defaultLanguage: "en",
  enabledSections: SECTIONS_ORDER.map((s) => s.key),
  googleAnalyticsId: "",
  cvFiles: {},
  lightThemePaletteId: DEFAULT_LIGHT_PALETTE_ID,
  darkThemePaletteId: DEFAULT_DARK_PALETTE_ID,
  faviconPath: "/favicon.ico",
  seoDescriptions: {},
};

type WizardPhase = "loading" | "choose-mode" | "editing" | "done";

interface SetupGetResponse {
  hasConfig: boolean;
  siteConfig?: {
    name?: string;
    title?: string;
    email?: string;
    profileImage?: string;
    defaultLanguage?: string;
    availableLanguages?: string[];
    enabledSections?: string[];
    socialLinks?: { platform: string; url: string }[];
    analytics?: { googleAnalyticsId?: string };
    cvFiles?: Record<string, string>;
    favicon?: string;
    theme?: {
      lightThemePaletteId?: ThemePaletteId;
      darkThemePaletteId?: ThemePaletteId;
    };
  };
  content?: SetupContentState;
  i18n?: Record<string, unknown>;
}

export function SetupWizard() {
  const [phase, setPhase] = useState<WizardPhase>("loading");
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>(initialData);
  const [content, setContent] = useState<SetupContentState>({});
  const [activeLang, setActiveLang] = useState<string>(
    initialData.languages[0] || "en"
  );
  const [existingLoaded, setExistingLoaded] = useState(false);
  const [profileFile, setProfileFile] = useState<File | null>(null);
  const [faviconFile, setFaviconFile] = useState<File | null>(null);
  const [cvUploads, setCvUploads] = useState<Record<string, File | null>>({});
  const [saveStatus, setSaveStatus] = useState<
    "idle" | "saving" | "success" | "error"
  >("idle");
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);
  const [uiLang, setUiLang] = useState<SetupUiLang>("en");
  const [setupToken, setSetupToken] = useState<string>("");
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stepsContainerRef = useRef<HTMLDivElement | null>(null);
  const saveLockRef = useRef(false);

  const labels = getSetupLabels(uiLang);

  const saving = saveStatus === "saving";

  const effectiveSteps = [
    ...BASE_STEP_KEYS.slice(0, 5).map((key: BaseStepKey) => {
      return labels.wizard.steps[key];
    }),
    ...SECTIONS_ORDER.filter((s) => data.enabledSections.includes(s.key)).map(
      (s) =>
        labels.wizard.sectionsOrder[
          s.key as keyof typeof labels.wizard.sectionsOrder
        ]
    ),
    labels.wizard.steps.reviewAndSave,
  ];

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const token = new URLSearchParams(window.location.search).get("token");
      if (token) {
        setSetupToken(token);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    const loadExisting = async () => {
      try {
        const res = await fetch("/api/setup", {
          signal: controller.signal,
          headers: setupToken ? { "x-setup-token": setupToken } : undefined,
        });
        clearTimeout(timeoutId);
        if (!res.ok) {
          setPhase("editing");
          return;
        }
        const json = (await res.json()) as SetupGetResponse;
        if (!json.hasConfig || !json.siteConfig) {
          setPhase("editing");
          return;
        }

        const cfg = json.siteConfig;

        const seoDescriptions: Record<string, string> = {};
        if (json.i18n) {
          for (const [lang, value] of Object.entries(json.i18n)) {
            const v = value as { seoDescription?: unknown };
            if (typeof v.seoDescription === "string") {
              seoDescriptions[lang] = v.seoDescription;
            }
          }
        }

        setData({
          name: (cfg.name as string) || initialData.name,
          title: (cfg.title as string) || initialData.title,
          email: (cfg.email as string) || initialData.email,
          profileImage:
            (cfg.profileImage as string) || initialData.profileImage,
          socialLinks: cfg.socialLinks || initialData.socialLinks,
          languages:
            cfg.availableLanguages && cfg.availableLanguages.length > 0
              ? cfg.availableLanguages
              : initialData.languages,
          defaultLanguage:
            (cfg.defaultLanguage as string) || initialData.defaultLanguage,
          enabledSections:
            cfg.enabledSections && cfg.enabledSections.length > 0
              ? cfg.enabledSections
              : initialData.enabledSections,
          googleAnalyticsId:
            (cfg.analytics?.googleAnalyticsId as string) ||
            initialData.googleAnalyticsId,
          cvFiles: cfg.cvFiles || initialData.cvFiles,
          lightThemePaletteId:
            (cfg.theme?.lightThemePaletteId as ThemePaletteId) ??
            initialData.lightThemePaletteId,
          darkThemePaletteId:
            (cfg.theme?.darkThemePaletteId as ThemePaletteId) ??
            initialData.darkThemePaletteId,
          faviconPath: (cfg.favicon as string) || initialData.faviconPath,
          seoDescriptions:
            Object.keys(seoDescriptions).length > 0
              ? seoDescriptions
              : initialData.seoDescriptions,
        });
        setContent(json.content || {});
        setExistingLoaded(true);
        setPhase("choose-mode");
      } catch {
        clearTimeout(timeoutId);
        setPhase("editing");
      }
    };

    loadExisting();

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [setupToken]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const stored = window.localStorage.getItem("setup-ui-lang");
      if (stored === "en" || stored === "tr") {
        setUiLang(stored);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem("setup-ui-lang", uiLang);
    } catch {
      // ignore
    }
  }, [uiLang]);

  useEffect(() => {
    if (!data.languages.includes(activeLang)) {
      setActiveLang(data.languages[0] || "en");
    }
  }, [data.languages, activeLang]);

  useEffect(() => {
    const container = stepsContainerRef.current;
    if (!container) return;
    try {
      const active = container.querySelector<HTMLButtonElement>(
        `[data-step-index="${step}"]`
      );
      if (!active) return;

      const containerRect = container.getBoundingClientRect();
      const activeRect = active.getBoundingClientRect();
      const delta =
        activeRect.left -
        containerRect.left -
        containerRect.width / 2 +
        activeRect.width / 2;

      container.scrollTo({
        left: container.scrollLeft + delta,
        behavior: "smooth",
      });
    } catch {
      // ignore
    }
  }, [step, effectiveSteps.length]);

  useEffect(() => {
    if (containerRef.current) {
      try {
        containerRef.current.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      } catch {
        containerRef.current.scrollIntoView();
      }
    }
  }, [step]);

  const update = (partial: Partial<FormData>) =>
    setData((prev) => ({ ...prev, ...partial }));

  const saveConfiguration = async () => {
    if (saveLockRef.current) {
      return false;
    }

    saveLockRef.current = true;
    setSaveStatus("saving");
    try {
      let profileImage = data.profileImage;
      let faviconPath = data.faviconPath;
      let cvFiles = { ...data.cvFiles };

      if (
        profileFile ||
        faviconFile ||
        Object.values(cvUploads).some((file) => file && file.size > 0)
      ) {
        const assetFormData = new FormData();

        if (profileFile) {
          assetFormData.append("profile", profileFile);
        }

        if (faviconFile) {
          assetFormData.append("favicon", faviconFile);
        }

        for (const [key, file] of Object.entries(cvUploads)) {
          if (file && file.size > 0) {
            assetFormData.append(`cv-${key}`, file);
          }
        }

        const assetsRes = await fetch("/api/setup-assets", {
          method: "POST",
          headers: setupToken ? { "x-setup-token": setupToken } : undefined,
          body: assetFormData,
        });

        if (!assetsRes.ok) {
          console.error("Failed to upload assets. Check console for details.");
          setSaveStatus("error");
          return false;
        }

        const assetsJson = (await assetsRes.json()) as {
          profileImage?: string;
          favicon?: string;
          cvFiles?: Record<string, string>;
        };

        if (assetsJson.profileImage) {
          profileImage = assetsJson.profileImage;
        }
        if (assetsJson.favicon) {
          faviconPath = assetsJson.favicon;
        }
        if (assetsJson.cvFiles) {
          cvFiles = { ...cvFiles, ...assetsJson.cvFiles };
        }
      }

      const res = await fetch("/api/setup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(setupToken ? { "x-setup-token": setupToken } : {}),
        },
        body: JSON.stringify({
          ...data,
          profileImage,
          faviconPath,
          cvFiles,
          content,
        }),
      });
      if (res.ok) {
        setSaveStatus("success");
        setLastSavedAt(new Date().toLocaleTimeString());
        return true;
      } else {
        console.error("Failed to save configuration. Check console for details.");
        setSaveStatus("error");
        return false;
      }
    } catch (err) {
      console.error("Failed to save configuration.", err);
      setSaveStatus("error");
      return false;
    } finally {
      saveLockRef.current = false;
      if (saveStatus === "saving") {
        setSaveStatus((prev) => (prev === "saving" ? "idle" : prev));
      }
    }
  };

  const handleQuickSave = async () => {
    await saveConfiguration();
  };

  const handleFinalizeSave = async () => {
    const ok = await saveConfiguration();
    if (ok) {
      setPhase("done");
    }
  };

  if (phase === "done") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-5">
        <div className="max-w-md w-full text-center space-y-4">
          <div className="text-4xl">&#10003;</div>
          <h1 className="text-2xl font-bold text-foreground">
            {labels.wizard.doneTitle}
          </h1>
          <p className="text-sm text-muted-foreground">
            {labels.wizard.doneDescription}{" "}
            <code className="bg-secondary px-1 rounded">data/</code>{" "}
            {labels.wizard.doneDescriptionSuffix}
          </p>
          <a
            href={`/${data.defaultLanguage || "en"}`}
            className="inline-block mt-4 px-6 py-2 bg-foreground text-background rounded-md text-sm font-medium hover:opacity-80 transition-opacity"
          >
            {labels.wizard.doneCta}
          </a>
        </div>
      </div>
    );
  }

  if (phase === "loading") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-5">
        <div className="max-w-md w-full text-center space-y-4">
          <h1 className="text-2xl font-bold text-foreground">
            {labels.wizard.loadingTitle}
          </h1>
          <p className="text-sm text-muted-foreground">
            {labels.wizard.loadingDescription}
          </p>
        </div>
      </div>
    );
  }

  if (phase === "choose-mode" && existingLoaded) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-5">
        <div className="max-w-md w-full space-y-6">
          <h1 className="text-2xl font-bold text-foreground">
            {labels.wizard.chooseExistingTitle}
          </h1>
          <p className="text-sm text-muted-foreground">
            {labels.wizard.chooseExistingDescription}
          </p>
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setPhase("editing");
                setStep(0);
              }}
              className="px-4 py-2 text-sm font-medium bg-foreground text-background rounded-md hover:opacity-80 transition-opacity"
            >
              {labels.wizard.chooseExistingEdit}
            </button>
            <button
              type="button"
              onClick={() => {
                setData(initialData);
                setContent({});
                setPhase("editing");
                setStep(0);
              }}
              className="px-4 py-2 text-sm font-medium border border-border text-foreground rounded-md hover:bg-secondary transition-colors"
            >
              {labels.wizard.chooseExistingReset}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-background flex justify-center items-start py-10 px-5"
    >
      <div className="max-w-lg w-full flex flex-col gap-4 min-h-[720px] max-h-[820px]">
        {/* Header */}
        <div className="mb-4">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground mb-1">
                {labels.wizard.title}
              </h1>
              <p className="text-sm text-muted-foreground">
                {labels.wizard.subtitle}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-muted-foreground">
                {labels.wizard.uiLangLabel}
              </span>
              <div className="inline-flex rounded-md border border-border overflow-hidden">
                {(["en", "tr"] as SetupUiLang[]).map((lang) => {
                  const isActive = uiLang === lang;
                  return (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setUiLang(lang)}
                      className={`px-2 py-1 text-[11px] font-medium transition-colors ${
                        isActive
                          ? "bg-foreground text-background"
                          : "bg-background text-foreground hover:bg-secondary"
                      }`}
                    >
                      {lang.toUpperCase()}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div
            className="-mx-4 px-4 overflow-x-auto"
            ref={stepsContainerRef}
          >
            <div className="flex items-center gap-4 min-w-max py-1">
              {effectiveSteps.map((label, index) => {
                const isActive = index === step;
                const isCompleted = index < step;
                const baseCircle =
                  "flex h-7 w-7 items-center justify-center rounded-full border text-xs font-medium shrink-0 transition-colors";
                const circleClasses = isActive
                  ? "bg-foreground text-background border-foreground"
                  : isCompleted
                  ? "bg-secondary text-foreground border-border"
                  : "bg-background text-muted-foreground border-border";

                const textClasses = isActive
                  ? "text-xs font-medium text-foreground"
                  : "text-xs text-muted-foreground group-hover:text-foreground";

                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setStep(index)}
                    className="group flex items-center gap-2 focus:outline-none cursor-pointer"
                    data-step-index={index}
                  >
                    <div className={`${baseCircle} ${circleClasses}`}>
                      {index + 1}
                    </div>
                    <span className={textClasses}>{label}</span>
                    {index < effectiveSteps.length - 1 && (
                      <div className="h-px w-6 bg-border opacity-60" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto pr-1">
          {saveStatus === "success" && lastSavedAt && (
            <p className="mb-4 text-xs text-emerald-600">
              {labels.common.savedAt} {lastSavedAt}
            </p>
          )}
          {saveStatus === "error" && (
            <p className="mb-4 text-xs text-red-500">
              {labels.common.saveError}
            </p>
          )}

          {step === 0 && (
            <PersonalInfoStep
              data={data}
              onChange={update}
              onProfileFileChange={setProfileFile}
            onFaviconFileChange={setFaviconFile}
              uiLang={uiLang}
            />
          )}

          {step === 1 && (
            <SocialLinksStep
              data={data}
              onChange={update}
              platforms={PLATFORMS}
              uiLang={uiLang}
            />
          )}

          {step === 2 && (
            <LanguagesStep
              data={data}
              onChange={update}
              cvUploads={cvUploads}
              onCvUploadChange={(lang, file) =>
                setCvUploads((prev) => ({ ...prev, [lang]: file }))
              }
              onCvClear={(lang) => {
                setData((prev) => {
                  const next = { ...prev.cvFiles };
                  delete next[lang];
                  return { ...prev, cvFiles: next };
                });
                setCvUploads((prev) => {
                  const next = { ...prev };
                  delete next[lang];
                  return next;
                });
              }}
              uiLang={uiLang}
            />
          )}

          {step === 3 && (
            <ThemeStep data={data} onChange={update} uiLang={uiLang} />
          )}

          {step === 4 && (
            <SectionsStep data={data} onChange={update} uiLang={uiLang} />
          )}

          {step > 4 && step < effectiveSteps.length - 1 && (
            <ContentStep
              section={
                SECTIONS_ORDER.filter((s) =>
                  data.enabledSections.includes(s.key)
                )[step - 5].key as
                  | "hero"
                  | "about"
                  | "experience"
                  | "education"
                  | "skills"
                  | "projects"
                  | "certifications"
                  | "contact"
              }
              formData={data}
              content={content}
              onChange={setContent}
              activeLang={activeLang}
              onActiveLangChange={setActiveLang}
              uiLang={uiLang}
            />
          )}

          {step === effectiveSteps.length - 1 && (
            <ReviewStep data={data} uiLang={uiLang} />
          )}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-border flex items-center justify-between">
          <button
            type="button"
            onClick={() => setStep((s) => s - 1)}
            disabled={step === 0}
            className="px-4 py-2 text-sm font-medium text-foreground border border-border rounded-md hover:bg-secondary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            {labels.common.back}
          </button>
          {step < effectiveSteps.length - 1 ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleQuickSave}
                disabled={saving}
                className="px-4 py-2 text-sm font-medium border border-border text-foreground rounded-md hover:bg-secondary transition-colors disabled:opacity-50"
              >
                {saving ? labels.common.saving : labels.common.save}
              </button>
              <button
                type="button"
                onClick={() => setStep((s) => s + 1)}
                disabled={saving}
                className="px-4 py-2 text-sm font-medium bg-foreground text-background rounded-md hover:opacity-80 transition-opacity disabled:opacity-50"
              >
                {labels.common.next}
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleQuickSave}
                disabled={saving}
                className="px-4 py-2 text-sm font-medium border border-border text-foreground rounded-md hover:bg-secondary transition-colors disabled:opacity-50"
              >
                {saving ? labels.common.saving : labels.common.save}
              </button>
              <button
                type="button"
                onClick={handleFinalizeSave}
                disabled={saving || !data.name || !data.email}
                className="px-6 py-2 text-sm font-medium bg-foreground text-background rounded-md hover:opacity-80 transition-opacity disabled:opacity-50"
              >
                {saving ? labels.common.saving : labels.common.saveAndGenerate}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
