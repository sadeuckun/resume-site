export type Lang = string;

export interface SocialLink {
  id?: string;
  platform: string;
  url: string;
}

import type { ThemePaletteId } from "../theme/palettes";

export interface SiteConfig {
  name: string;
  title: string;
  email: string;
  profileImage: string;
  favicon?: string;
  defaultLanguage: Lang;
  availableLanguages: Lang[];
  enabledSections: SectionKey[];
  socialLinks: SocialLink[];
  analytics: {
    googleAnalyticsId: string;
  };
  cvFiles?: Record<string, string>;
  theme?: {
    lightThemePaletteId: ThemePaletteId;
    darkThemePaletteId: ThemePaletteId;
  };
}

export type SectionKey =
  | "hero"
  | "about"
  | "experience"
  | "education"
  | "skills"
  | "projects"
  | "certifications"
  | "contact";

export interface HeroContent {
  name: string;
  title: string;
  cvButtonText: string;
}

export interface AboutContent {
  description: string;
}

export interface ExperienceProject {
  id?: string;
  name: string;
  description: string;
  details: string[];
}

export interface ExperienceItem {
  id?: string;
  title: string;
  company: string;
  period: string;
  description?: string;
  badge?: string;
  projects: ExperienceProject[];
}

export interface ExperienceContent {
  items: ExperienceItem[];
}

export interface EducationItem {
  id?: string;
  degree: string;
  institution: string;
  period: string;
  note?: string;
}

export interface EducationContent {
  items: EducationItem[];
}

export interface SkillCategory {
  id?: string;
  category: string;
  items: string;
}

export interface SkillsContent {
  categories: SkillCategory[];
}

export interface ProjectLink {
  id?: string;
  label: string;
  url: string;
}

export interface ProjectItem {
  id?: string;
  title: string;
  description: string;
  tags: string[];
  links: ProjectLink[];
}

export interface ProjectsContent {
  items: ProjectItem[];
}

export interface CertificationItem {
  id?: string;
  name: string;
  issuer: string;
}

export interface CertificationsContent {
  items: CertificationItem[];
}

export interface ContactContent {
  heading: string;
  emailLabel: string;
  linkedinLabel: string;
  copyright: string;
}

export interface I18nLabels {
  about: string;
  experience: string;
  education: string;
  skills: string;
  projects: string;
  certifications: string;
  downloadCv: string;
  toggleTheme: string;
  seoDescription: string;
}

export interface AllContent {
  hero: HeroContent;
  about: AboutContent;
  experience: ExperienceContent;
  education: EducationContent;
  skills: SkillsContent;
  projects: ProjectsContent;
  certifications: CertificationsContent;
  contact: ContactContent;
}
