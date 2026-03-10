import { readFileSync } from "fs";
import { join } from "path";
import type {
  SiteConfig,
  I18nLabels,
  HeroContent,
  AboutContent,
  ExperienceContent,
  EducationContent,
  SkillsContent,
  ProjectsContent,
  CertificationsContent,
  ContactContent,
  AllContent,
  Lang,
} from "./types";

const dataDir = join(process.cwd(), "data");

function readJson<T>(path: string): T {
  const raw = readFileSync(path, "utf-8");
  return JSON.parse(raw) as T;
}

export function getSiteConfig(): SiteConfig {
  return readJson<SiteConfig>(join(dataDir, "site.config.json"));
}

export function getI18nLabels(lang: Lang): I18nLabels {
  return readJson<I18nLabels>(join(dataDir, "i18n", `${lang}.json`));
}

function getContentFile<T>(lang: Lang, section: string): T {
  return readJson<T>(join(dataDir, "content", lang, `${section}.json`));
}

export function getHero(lang: Lang) {
  return getContentFile<HeroContent>(lang, "hero");
}
export function getAbout(lang: Lang) {
  return getContentFile<AboutContent>(lang, "about");
}
export function getExperience(lang: Lang) {
  return getContentFile<ExperienceContent>(lang, "experience");
}
export function getEducation(lang: Lang) {
  return getContentFile<EducationContent>(lang, "education");
}
export function getSkills(lang: Lang) {
  return getContentFile<SkillsContent>(lang, "skills");
}
export function getProjects(lang: Lang) {
  return getContentFile<ProjectsContent>(lang, "projects");
}
export function getCertifications(lang: Lang) {
  return getContentFile<CertificationsContent>(lang, "certifications");
}
export function getContact(lang: Lang) {
  return getContentFile<ContactContent>(lang, "contact");
}

export function getAllContent(lang: Lang): AllContent {
  return {
    hero: getHero(lang),
    about: getAbout(lang),
    experience: getExperience(lang),
    education: getEducation(lang),
    skills: getSkills(lang),
    projects: getProjects(lang),
    certifications: getCertifications(lang),
    contact: getContact(lang),
  };
}
