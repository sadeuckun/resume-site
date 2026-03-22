import type { FormData } from "../types";
import { FormField } from "../components/FormField";
import { getSetupLabels, type SetupUiLang } from "../i18n";

const AVAILABLE_LANGS = ["tr", "en", "de", "fr", "es"];

interface LanguagesStepProps {
  data: FormData;
  onChange: (partial: Partial<FormData>) => void;
  cvUploads: Record<string, File | null>;
  onCvUploadChange: (lang: string, file: File | null) => void;
  onCvClear: (lang: string) => void;
  uiLang: SetupUiLang;
}

export function LanguagesStep({
  data,
  onChange,
  cvUploads,
  onCvUploadChange,
  onCvClear,
  uiLang,
}: LanguagesStepProps) {
  const labels = getSetupLabels(uiLang).languages;
  const toggleLanguage = (lang: string) => {
    if (data.languages.includes(lang)) {
      if (data.languages.length <= 1) return;
      const languages = data.languages.filter((l) => l !== lang);
      const defaultLanguage = languages.includes(data.defaultLanguage)
        ? data.defaultLanguage
        : languages[0];
      onChange({ languages, defaultLanguage });
    } else {
      onChange({ languages: [...data.languages, lang] });
    }
  };

  return (
    <div className="space-y-6">
      <FormField label={labels.availableLabel}>
        <div className="flex flex-wrap gap-2">
          {AVAILABLE_LANGS.map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => toggleLanguage(lang)}
              className={`px-3 py-1.5 text-xs rounded-md border transition-colors ${
                data.languages.includes(lang)
                  ? "bg-foreground text-background border-foreground"
                  : "bg-background text-foreground border-border hover:bg-secondary"
              }`}
            >
              {lang.toUpperCase()}
            </button>
          ))}
        </div>
      </FormField>
      <FormField label={labels.defaultLabel}>
        <select
          value={data.defaultLanguage}
          onChange={(e) => onChange({ defaultLanguage: e.target.value })}
          className="px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
        >
          {data.languages.map((lang) => (
            <option key={lang} value={lang}>
              {lang.toUpperCase()}
            </option>
          ))}
        </select>
      </FormField>
      <FormField
        label={labels.perLanguageCvLabel}
        helperText={labels.perLanguageCvHelper}
      >
        <div className="space-y-2">
          {data.languages.map((lang) => (
            <div key={lang} className="space-y-1">
              <span className="text-xs font-medium text-muted-foreground">
                {lang.toUpperCase()}
              </span>
              <input
                type="text"
                readOnly
                value={cvUploads[lang]?.name || ""}
                placeholder={getSetupLabels(uiLang).common.noFileSelected}
                className="w-full px-3 py-2 text-xs border border-border rounded-md bg-muted text-foreground/80 placeholder:text-muted-foreground cursor-default"
              />
              <div className="flex items-center gap-2">
                <input
                  id={`cv-${lang}`}
                  type="file"
                  accept="application/pdf"
                  onChange={(e) =>
                    onCvUploadChange(lang, e.target.files?.[0] ?? null)
                  }
                  className="w-full text-xs text-foreground file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-medium file:bg-foreground file:text-background hover:file:opacity-80"
                />
              </div>
              {data.cvFiles?.[lang] && (
                <div className="flex items-center justify-between">
                  <p className="text-[11px] text-muted-foreground">
                    {getSetupLabels(uiLang).common.current} {data.cvFiles[lang]}
                  </p>
                  <div className="flex items-center gap-3">
                    <a
                      href={data.cvFiles[lang]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-muted-foreground hover:text-foreground"
                    >
                      {getSetupLabels(uiLang).common.preview}
                    </a>
                    <button
                      type="button"
                      onClick={() => onCvClear(lang)}
                      className="text-[11px] text-muted-foreground hover:text-foreground"
                    >
                      {getSetupLabels(uiLang).common.clear}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </FormField>
      <FormField
        label={labels.defaultCvLabel}
        helperText={labels.defaultCvHelper}
      >
        <div className="space-y-1">
          <input
            type="text"
            readOnly
            value={cvUploads.default?.name || ""}
            placeholder={getSetupLabels(uiLang).common.noFileSelected}
            className="w-full px-3 py-2 text-xs border border-border rounded-md bg-muted text-foreground/80 placeholder:text-muted-foreground cursor-default"
          />
          <div className="flex items-center gap-2">
            <input
              id="cv-default"
              type="file"
              accept="application/pdf"
              onChange={(e) =>
                onCvUploadChange("default", e.target.files?.[0] ?? null)
              }
              className="w-full text-xs text-foreground file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-medium file:bg-foreground file:text-background hover:file:opacity-80"
            />
          </div>
          {data.cvFiles?.default && (
            <div className="flex items-center justify-between">
              <p className="text-[11px] text-muted-foreground">
                {getSetupLabels(uiLang).common.current} {data.cvFiles.default}
              </p>
              <div className="flex items-center gap-3">
                <a
                  href={data.cvFiles.default}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-muted-foreground hover:text-foreground"
                >
                  {getSetupLabels(uiLang).common.preview}
                </a>
                <button
                  type="button"
                  onClick={() => onCvClear("default")}
                  className="text-[11px] text-muted-foreground hover:text-foreground"
                >
                  {getSetupLabels(uiLang).common.clear}
                </button>
              </div>
            </div>
          )}
        </div>
      </FormField>
    </div>
  );
}
