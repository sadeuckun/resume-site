import type { FormData } from "../types";
import { getSetupLabels, type SetupUiLang } from "../i18n";

const ALL_SECTIONS = [
  { key: "hero" },
  { key: "about" },
  { key: "experience" },
  { key: "education" },
  { key: "skills" },
  { key: "projects" },
  { key: "certifications" },
  { key: "contact" },
];

interface SectionsStepProps {
  data: FormData;
  onChange: (partial: Partial<FormData>) => void;
  uiLang: SetupUiLang;
}

export function SectionsStep({ data, onChange, uiLang }: SectionsStepProps) {
  const labels = getSetupLabels(uiLang);
  const toggleSection = (key: string) => {
    const enabledSections = data.enabledSections.includes(key)
      ? data.enabledSections.filter((s) => s !== key)
      : [...data.enabledSections, key];
    onChange({ enabledSections });
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-medium text-foreground mb-2">
        {labels.sections.toggleLabel}
      </label>
      {ALL_SECTIONS.map((section) => (
        <button
          key={section.key}
          type="button"
          onClick={() => toggleSection(section.key)}
          className={`w-full flex items-center justify-between px-4 py-3 rounded-md border transition-colors ${
            data.enabledSections.includes(section.key)
              ? "bg-secondary/50 border-border"
              : "bg-background border-border opacity-50"
          }`}
        >
          <span className="text-sm text-foreground">
            {labels.wizard.sectionsOrder[
              section.key as keyof typeof labels.wizard.sectionsOrder
            ]}
          </span>
          <span
            className={`text-xs font-medium ${
              data.enabledSections.includes(section.key)
                ? "text-foreground"
                : "text-muted-foreground"
            }`}
          >
            {data.enabledSections.includes(section.key)
              ? labels.common.on
              : labels.common.off}
          </span>
        </button>
      ))}
    </div>
  );
}

