"use client";

import { useEffect } from "react";
import type { SiteConfig } from "@/lib/types";
import {
  DARK_PALETTES,
  LIGHT_PALETTES,
  getPaletteById,
} from "@/theme/palettes";

interface ThemeRuntimeProps {
  config: SiteConfig;
}

export function ThemeRuntime({ config }: ThemeRuntimeProps) {
  useEffect(() => {
    if (typeof document === "undefined") return;

    const apply = () => {
      const root = document.documentElement;
      const isDark = root.classList.contains("dark");

      const theme = config.theme;
      const palette =
        isDark
          ? getPaletteById(
              "dark",
              theme?.darkThemePaletteId ?? "dark-default"
            ) ?? DARK_PALETTES[0]
          : getPaletteById(
              "light",
              theme?.lightThemePaletteId ?? "light-default"
            ) ?? LIGHT_PALETTES[0];

      const { values } = palette;

      root.style.setProperty("--background", values.background);
      root.style.setProperty("--foreground", values.foreground);
      root.style.setProperty("--card", values.card);
      root.style.setProperty("--card-foreground", values.cardForeground);
      root.style.setProperty("--popover", values.popover);
      root.style.setProperty("--popover-foreground", values.popoverForeground);
      root.style.setProperty("--primary", values.primary);
      root.style.setProperty("--primary-foreground", values.primaryForeground);
      root.style.setProperty("--secondary", values.secondary);
      root.style.setProperty(
        "--secondary-foreground",
        values.secondaryForeground
      );
      root.style.setProperty("--muted", values.muted);
      root.style.setProperty("--muted-foreground", values.mutedForeground);
      root.style.setProperty("--accent", values.accent);
      root.style.setProperty("--accent-foreground", values.accentForeground);
      root.style.setProperty("--destructive", values.destructive);
      root.style.setProperty("--border", values.border);
      root.style.setProperty("--input", values.input);
      root.style.setProperty("--ring", values.ring);
    };

    apply();

    const observer = new MutationObserver(() => {
      apply();
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      observer.disconnect();
    };
  }, [config.theme]);

  return null;
}

