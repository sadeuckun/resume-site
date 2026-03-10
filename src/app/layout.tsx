import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { getSiteConfig } from "@/lib/data";
import {
  DARK_PALETTES,
  LIGHT_PALETTES,
  getPaletteById,
  type PaletteValues,
} from "@/theme/palettes";

const dmSans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
});

const baseMetadata: Metadata = {
  icons: { icon: "/favicon.ico" },
};

function getInitialPaletteValues(): {
  light: PaletteValues;
  dark: PaletteValues;
} {
  try {
    const config = getSiteConfig();
    const lightId = config.theme?.lightThemePaletteId ?? "light-default";
    const darkId = config.theme?.darkThemePaletteId ?? "dark-default";

    const light =
      getPaletteById("light", lightId) ?? LIGHT_PALETTES[0];
    const dark =
      getPaletteById("dark", darkId) ?? DARK_PALETTES[0];

    return {
      light: light.values,
      dark: dark.values,
    };
  } catch {
    return {
      light: LIGHT_PALETTES[0].values,
      dark: DARK_PALETTES[0].values,
    };
  }
}

const INITIAL_PALETTES = getInitialPaletteValues();

export async function generateMetadata(): Promise<Metadata> {
  let favicon = "/favicon.ico";
  try {
    const config = getSiteConfig();
    if (config.favicon && typeof config.favicon === "string") {
      favicon = config.favicon;
    }
  } catch {
    // ignore and keep default
  }

  return {
    ...baseMetadata,
    icons: { icon: favicon },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var palettes=${JSON.stringify(
              INITIAL_PALETTES
            )};var t=localStorage.getItem("theme");var isDark=t==="dark"||(!t&&matchMedia("(prefers-color-scheme:dark)").matches);var mode=isDark?"dark":"light";var root=document.documentElement;if(isDark){root.classList.add("dark");}else{root.classList.remove("dark");}var v=palettes[mode];if(!v)return;root.style.setProperty("--background",v.background);root.style.setProperty("--foreground",v.foreground);root.style.setProperty("--card",v.card);root.style.setProperty("--card-foreground",v.cardForeground);root.style.setProperty("--popover",v.popover);root.style.setProperty("--popover-foreground",v.popoverForeground);root.style.setProperty("--primary",v.primary);root.style.setProperty("--primary-foreground",v.primaryForeground);root.style.setProperty("--secondary",v.secondary);root.style.setProperty("--secondary-foreground",v.secondaryForeground);root.style.setProperty("--muted",v.muted);root.style.setProperty("--muted-foreground",v.mutedForeground);root.style.setProperty("--accent",v.accent);root.style.setProperty("--accent-foreground",v.accentForeground);root.style.setProperty("--destructive",v.destructive);root.style.setProperty("--border",v.border);root.style.setProperty("--input",v.input);root.style.setProperty("--ring",v.ring);}catch(e){}})()`,
          }}
        />
      </head>
      <body
        className={`${dmSans.variable} ${GeistMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
