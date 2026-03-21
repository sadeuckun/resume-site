import type { ThemePaletteId } from "../../theme/palettes";

export interface SocialLink {
  id?: string;
  platform: string;
  url: string;
}

export interface FormData {
  name: string;
  title: string;
  email: string;
  profileImage: string;
  socialLinks: SocialLink[];
  languages: string[];
  defaultLanguage: string;
  enabledSections: string[];
  googleAnalyticsId: string;
  cvFiles: Record<string, string>;
  lightThemePaletteId: ThemePaletteId;
  darkThemePaletteId: ThemePaletteId;
  faviconPath: string;
  seoDescriptions: Record<string, string>;
}

export type SetupContentState = Record<string, Record<string, unknown>>;
