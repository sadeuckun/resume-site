export type ThemeMode = "light" | "dark";

export interface PaletteValues {
  background: string;
  foreground: string;
  card: string;
  cardForeground: string;
  popover: string;
  popoverForeground: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  muted: string;
  mutedForeground: string;
  accent: string;
  accentForeground: string;
  destructive: string;
  border: string;
  input: string;
  ring: string;
}

export interface ThemePalette {
  id: string;
  label: string;
  mode: ThemeMode;
  values: PaletteValues;
}

const lightBase: PaletteValues = {
  background: "#ffffff",
  foreground: "#09090b",
  card: "#ffffff",
  cardForeground: "#09090b",
  popover: "#ffffff",
  popoverForeground: "#09090b",
  primary: "#e70044",
  primaryForeground: "#fff1f2",
  secondary: "#f4f4f5",
  secondaryForeground: "#18181b",
  muted: "#f4f4f5",
  mutedForeground: "#71717b",
  accent: "#f4f4f5",
  accentForeground: "#18181b",
  destructive: "#e40014",
  border: "#e4e4e7",
  input: "#e4e4e7",
  ring: "#9f9fa9",
};

const darkBase: PaletteValues = {
  background: "#09090b",
  foreground: "#fafafa",
  card: "#18181b",
  cardForeground: "#fafafa",
  popover: "#18181b",
  popoverForeground: "#fafafa",
  primary: "#ff2357",
  primaryForeground: "#fff1f2",
  secondary: "#27272a",
  secondaryForeground: "#fafafa",
  muted: "#27272a",
  mutedForeground: "#9f9fa9",
  accent: "#27272a",
  accentForeground: "#fafafa",
  destructive: "#ff6568",
  border: "rgba(255, 255, 255, 0.1)",
  input: "rgba(255, 255, 255, 0.15)",
  ring: "#71717b",
};

export const LIGHT_PALETTES: ThemePalette[] = [
  {
    id: "light-default",
    label: "Default",
    mode: "light",
    values: lightBase,
  },
  {
    id: "light-soft",
    label: "Soft",
    mode: "light",
    values: {
      ...lightBase,
      background: "#f9fafb",
      card: "#ffffff",
      primary: "#2563eb",
      primaryForeground: "#eff6ff",
      accent: "#e5e7eb",
      accentForeground: "#111827",
    },
  },
  {
    id: "light-warm",
    label: "Warm",
    mode: "light",
    values: {
      ...lightBase,
      background: "#fffbf5",
      card: "#ffffff",
      primary: "#ea580c",
      primaryForeground: "#fff7ed",
      secondary: "#fef7ed",
      muted: "#fef7ed",
      accent: "#fed7aa",
      accentForeground: "#7c2d12",
      border: "#ede5dc",
      input: "#ede5dc",
      ring: "#ea580c",
    },
  },
  {
    id: "light-minimal",
    label: "Minimal",
    mode: "light",
    values: {
      ...lightBase,
      background: "#ffffff",
      card: "#f9fafb",
      primary: "#111827",
      primaryForeground: "#f9fafb",
      accent: "#e5e7eb",
      accentForeground: "#111827",
    },
  },
];

export const DARK_PALETTES: ThemePalette[] = [
  {
    id: "dark-default",
    label: "Default",
    mode: "dark",
    values: darkBase,
  },
  {
    id: "dark-deep",
    label: "Deep",
    mode: "dark",
    values: {
      ...darkBase,
      background: "#020617",
      card: "#020617",
      primary: "#38bdf8",
      primaryForeground: "#0f172a",
      accent: "#0f172a",
      accentForeground: "#e5e7eb",
    },
  },
  {
    id: "dark-emerald",
    label: "Emerald",
    mode: "dark",
    values: {
      ...darkBase,
      background: "#022c22",
      card: "#022c22",
      primary: "#22c55e",
      primaryForeground: "#022c22",
      accent: "#064e3b",
      accentForeground: "#bbf7d0",
    },
  },
  {
    id: "dark-vibrant",
    label: "Vibrant",
    mode: "dark",
    values: {
      ...darkBase,
      background: "#020617",
      card: "#111827",
      primary: "#f97316",
      primaryForeground: "#0f172a",
      accent: "#4b5563",
      accentForeground: "#f9fafb",
    },
  },
];

export type ThemePaletteId =
  | (typeof LIGHT_PALETTES)[number]["id"]
  | (typeof DARK_PALETTES)[number]["id"];

export function getPaletteById(
  mode: ThemeMode,
  id: ThemePaletteId
): ThemePalette | undefined {
  const source = mode === "light" ? LIGHT_PALETTES : DARK_PALETTES;
  return source.find((p) => p.id === id);
}

