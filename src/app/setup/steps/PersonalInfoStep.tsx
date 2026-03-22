import type { FormData } from "../types";
import { FormField } from "../components/FormField";
import { LangTabs } from "../components/LangTabs";
import { getSetupLabels, type SetupUiLang } from "../i18n";
import { useState } from "react";

interface PersonalInfoStepProps {
  data: FormData;
  onChange: (partial: Partial<FormData>) => void;
  onProfileFileChange: (file: File | null) => void;
  onFaviconFileChange: (file: File | null) => void;
  uiLang: SetupUiLang;
}

export function PersonalInfoStep({
  data,
  onChange,
  onProfileFileChange,
  onFaviconFileChange,
  uiLang,
}: PersonalInfoStepProps) {
  const labels = getSetupLabels(uiLang).personalInfo;
  const languages = data.languages.length > 0 ? data.languages : ["en"];
  const [activeSeoLang, setActiveSeoLang] = useState<string>(
    data.defaultLanguage || languages[0]
  );

  const handleSeoChange = (lang: string, value: string) => {
    const current = data.seoDescriptions || {};
    onChange({
      seoDescriptions: {
        ...current,
        [lang]: value,
      },
    });
  };

  return (
    <div className="space-y-4">
      <FormField label={labels.fullNameLabel}>
        <input
          type="text"
          value={data.name}
          onChange={(e) => onChange({ name: e.target.value })}
          placeholder={labels.fullNamePlaceholder}
          className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
        />
      </FormField>
      <FormField label={labels.jobTitleLabel}>
        <input
          type="text"
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder={labels.jobTitlePlaceholder}
          className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
        />
      </FormField>
      <FormField label={labels.emailLabel}>
        <input
          type="email"
          value={data.email}
          onChange={(e) => onChange({ email: e.target.value })}
          placeholder={labels.emailPlaceholder}
          className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
        />
      </FormField>
      <FormField
        label={labels.profileImageLabel}
        helperText={labels.profileImageHelper}
      >
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/jpg"
          onChange={(e) => onProfileFileChange(e.target.files?.[0] ?? null)}
          className="w-full text-xs text-foreground file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-medium file:bg-foreground file:text-background hover:file:opacity-80"
        />
        {data.profileImage && (
          <div className="mt-2 flex items-start gap-2">
            <img
              src={data.profileImage}
              alt="Profile preview"
              className="h-10 w-10 rounded-md border border-border object-cover bg-muted"
            />
            <p className="text-[11px] text-muted-foreground break-all">
              {labels.currentPrefix} {data.profileImage}
            </p>
          </div>
        )}
      </FormField>
      <FormField label={labels.googleAnalyticsLabel}>
        <input
          type="text"
          value={data.googleAnalyticsId}
          onChange={(e) => onChange({ googleAnalyticsId: e.target.value })}
          placeholder={labels.googleAnalyticsPlaceholder}
          className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
        />
      </FormField>
      <FormField label={labels.faviconLabel} helperText={labels.faviconHelper}>
        <input
          type="file"
          accept="image/x-icon,image/png,image/jpeg,image/webp"
          onChange={(e) => onFaviconFileChange(e.target.files?.[0] ?? null)}
          className="w-full text-xs text-foreground file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-medium file:bg-foreground file:text-background hover:file:opacity-80"
        />
        {data.faviconPath && (
          <div className="mt-2 flex items-start gap-2">
            <img
              src={data.faviconPath}
              alt="Favicon preview"
              className="h-8 w-8 rounded border border-border object-contain bg-muted p-1"
            />
            <p className="text-[11px] text-muted-foreground break-all">
              {labels.currentPrefix} {data.faviconPath}
            </p>
          </div>
        )}
      </FormField>
      <div className="space-y-2">
        <p className="text-xs font-medium text-foreground">
          {labels.seoDescriptionsLabel}
        </p>
        <p className="text-[10px] text-muted-foreground">
          {labels.seoDescriptionsHelper}
        </p>
        <LangTabs
          languages={languages}
          activeLang={activeSeoLang}
          onChange={setActiveSeoLang}
        />
        <textarea
          value={data.seoDescriptions?.[activeSeoLang] ?? ""}
          onChange={(e) => handleSeoChange(activeSeoLang, e.target.value)}
          rows={3}
          className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 resize-y"
        />
      </div>
    </div>
  );
}
