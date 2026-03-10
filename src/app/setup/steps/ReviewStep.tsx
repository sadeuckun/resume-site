import type { FormData } from "../types";
import { getSetupLabels, type SetupUiLang } from "../i18n";
import { DARK_PALETTES, LIGHT_PALETTES } from "../../../theme/palettes";

interface ReviewStepProps {
  data: FormData;
  uiLang: SetupUiLang;
}

export function ReviewStep({ data, uiLang }: ReviewStepProps) {
  const allLabels = getSetupLabels(uiLang);
  const labels = allLabels.review;
  const themeLabels = allLabels.theme;

  const lightPalette =
    LIGHT_PALETTES.find((p) => p.id === data.lightThemePaletteId) ??
    LIGHT_PALETTES[0];
  const darkPalette =
    DARK_PALETTES.find((p) => p.id === data.darkThemePaletteId) ??
    DARK_PALETTES[0];
  return (
    <div className="space-y-4">
      <div className="border border-border rounded-md p-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">{labels.nameLabel}</span>
          <span className="text-foreground font-medium">{data.name || "—"}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">{labels.titleLabel}</span>
          <span className="text-foreground font-medium">{data.title || "—"}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">{labels.emailLabel}</span>
          <span className="text-foreground font-medium">{data.email || "—"}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">{labels.languagesLabel}</span>
          <span className="text-foreground font-medium">
            {data.languages.join(", ").toUpperCase()}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">
            {labels.socialLinksLabel}
          </span>
          <span className="text-foreground font-medium">
            {data.socialLinks.filter((l) => l.url).length}{" "}
            {labels.socialLinksConfiguredSuffix}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">{labels.sectionsLabel}</span>
          <span className="text-foreground font-medium">
            {data.enabledSections.length} {labels.sectionsEnabledSuffix}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">{themeLabels.title}</span>
          <span className="text-foreground font-medium">
            {lightPalette.label} / {darkPalette.label}
          </span>
        </div>
      </div>
      <p className="text-xs text-muted-foreground">
        {labels.description}
      </p>
    </div>
  );
}

