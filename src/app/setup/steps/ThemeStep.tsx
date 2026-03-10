import type { FormData } from "../types";
import { FormField } from "../components/FormField";
import { getSetupLabels, type SetupUiLang } from "../i18n";
import {
  DARK_PALETTES,
  LIGHT_PALETTES,
  type ThemePalette,
  type ThemePaletteId,
} from "../../../theme/palettes";

interface ThemeStepProps {
  data: FormData;
  onChange: (partial: Partial<FormData>) => void;
  uiLang: SetupUiLang;
}

interface ThemePaletteOptionProps {
  palette: ThemePalette;
  selected: boolean;
  onSelect: () => void;
}

interface ThemePalettePreviewProps {
  palette: ThemePalette;
  modeLabel: string;
}

function ThemePaletteOption({
  palette,
  selected,
  onSelect,
}: ThemePaletteOptionProps) {
  const { values } = palette;
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`flex flex-col items-start gap-2 rounded-md border px-3 py-2 text-xs transition-colors ${
        selected
          ? "border-ring ring-2 ring-ring/40 bg-secondary"
          : "border-border bg-background hover:bg-secondary/60"
      }`}
    >
      <span className="font-medium text-foreground">{palette.label}</span>
      <div className="flex items-center gap-1.5">
        <span
          className="h-4 w-4 rounded-full border border-border"
          style={{ backgroundColor: values.background }}
        />
        <span
          className="h-4 w-4 rounded-full border border-border"
          style={{ backgroundColor: values.foreground }}
        />
        <span
          className="h-4 w-4 rounded-full border border-border"
          style={{ backgroundColor: values.primary }}
        />
        <span
          className="h-4 w-4 rounded-full border border-border"
          style={{ backgroundColor: values.accent }}
        />
      </div>
    </button>
  );
}

function ThemePalettePreview({ palette, modeLabel }: ThemePalettePreviewProps) {
  const { values } = palette;

  return (
    <div
      className="rounded-md border text-xs overflow-hidden"
      style={{
        backgroundColor: values.background,
        color: values.foreground,
        borderColor: values.border,
      }}
    >
      <div className="px-3 py-2 border-b text-[10px] font-medium opacity-80">
        {modeLabel}
      </div>
      <div className="px-3 py-3 space-y-2">
        <div className="h-2.5 w-24 rounded-full opacity-80" style={{ backgroundColor: values.muted }} />
        <div className="h-2.5 w-32 rounded-full opacity-90" style={{ backgroundColor: values.accent }} />
        <div className="flex gap-2 pt-1">
          <span
            className="inline-flex px-2 py-1 rounded-md border text-[10px] font-medium"
            style={{
              backgroundColor: values.primary,
              color: values.primaryForeground,
              borderColor: values.primary,
            }}
          >
            Primary
          </span>
          <span
            className="inline-flex px-2 py-1 rounded-md border text-[10px]"
            style={{
              backgroundColor: values.card,
              color: values.cardForeground,
              borderColor: values.border,
            }}
          >
            Card
          </span>
        </div>
      </div>
    </div>
  );
}

export function ThemeStep({ data, onChange, uiLang }: ThemeStepProps) {
  const labels = getSetupLabels(uiLang).theme;

  const handleSelect = (mode: "light" | "dark", id: ThemePaletteId) => {
    if (mode === "light") {
      onChange({ lightThemePaletteId: id });
    } else {
      onChange({ darkThemePaletteId: id });
    }
  };

  const selectedLight =
    LIGHT_PALETTES.find((p) => p.id === data.lightThemePaletteId) ??
    LIGHT_PALETTES[0];
  const selectedDark =
    DARK_PALETTES.find((p) => p.id === data.darkThemePaletteId) ??
    DARK_PALETTES[0];

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-sm font-semibold text-foreground">
          {labels.title}
        </h2>
        <p className="text-[11px] text-muted-foreground">
          {labels.description}
        </p>
      </div>

      <FormField label={labels.lightLabel}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {LIGHT_PALETTES.map((palette) => (
            <ThemePaletteOption
              key={palette.id}
              palette={palette}
              selected={palette.id === data.lightThemePaletteId}
              onSelect={() => handleSelect("light", palette.id)}
            />
          ))}
        </div>
      </FormField>

      <FormField label={labels.darkLabel}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {DARK_PALETTES.map((palette) => (
            <ThemePaletteOption
              key={palette.id}
              palette={palette}
              selected={palette.id === data.darkThemePaletteId}
              onSelect={() => handleSelect("dark", palette.id)}
            />
          ))}
        </div>
      </FormField>

      <FormField label={labels.previewLabel}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <ThemePalettePreview palette={selectedLight} modeLabel="Light mode" />
          <ThemePalettePreview palette={selectedDark} modeLabel="Dark mode" />
        </div>
      </FormField>
    </div>
  );
}

