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

const createFallbackId = (
  prefix: string,
  index: number,
  parts: Array<string | undefined>
) => {
  const suffix = parts
    .map((part) => (part || "").trim())
    .filter(Boolean)
    .join("-")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return suffix ? `${prefix}-${index}-${suffix}` : `${prefix}-${index}`;
};

function readJson<T>(path: string): T {
  const raw = readFileSync(path, "utf-8");
  return JSON.parse(raw) as T;
}

export function getSiteConfig(): SiteConfig {
  const config = readJson<SiteConfig>(join(dataDir, "site.config.json"));
  return {
    ...config,
    socialLinks: (config.socialLinks || []).map((link, index) => ({
      ...link,
      id: link.id || createFallbackId("social", index, [link.platform, link.url]),
    })),
  };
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
  const content = getContentFile<ExperienceContent>(lang, "experience");
  return {
    ...content,
    items: (content.items || []).map((item, index) => ({
      ...item,
      id:
        item.id ||
        createFallbackId("exp", index, [item.company, item.title, item.period]),
      projects: (item.projects || []).map((project, projectIndex) => ({
        ...project,
        id:
          project.id ||
          createFallbackId("expproject", projectIndex, [project.name]),
      })),
    })),
  };
}
export function getEducation(lang: Lang) {
  const content = getContentFile<EducationContent>(lang, "education");
  return {
    ...content,
    items: (content.items || []).map((item, index) => ({
      ...item,
      id:
        item.id ||
        createFallbackId("edu", index, [item.institution, item.degree, item.period]),
    })),
  };
}
export function getSkills(lang: Lang) {
  const content = getContentFile<SkillsContent>(lang, "skills");
  return {
    ...content,
    categories: (content.categories || []).map((category, index) => ({
      ...category,
      id:
        category.id ||
        createFallbackId("skill", index, [category.category, category.items]),
    })),
  };
}
export function getProjects(lang: Lang) {
  const content = getContentFile<ProjectsContent>(lang, "projects");
  return {
    ...content,
    items: (content.items || []).map((item, index) => ({
      ...item,
      id: item.id || createFallbackId("project", index, [item.title]),
      links: (item.links || []).map((link, linkIndex) => ({
        ...link,
        id:
          link.id || createFallbackId("plink", linkIndex, [link.label, link.url]),
      })),
    })),
  };
}
export function getCertifications(lang: Lang) {
  const content = getContentFile<CertificationsContent>(lang, "certifications");
  return {
    ...content,
    items: (content.items || []).map((item, index) => ({
      ...item,
      id: item.id || createFallbackId("cert", index, [item.name, item.issuer]),
    })),
  };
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
