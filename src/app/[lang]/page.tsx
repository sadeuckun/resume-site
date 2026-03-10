import { notFound } from "next/navigation";
import { getSiteConfig, getAllContent, getI18nLabels } from "@/lib/data";
import { isValidLang } from "@/lib/i18n";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Education } from "@/components/sections/Education";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Certifications } from "@/components/sections/Certifications";
import { Footer } from "@/components/sections/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { ThemeRuntime } from "@/components/ui/ThemeRuntime";

export default async function ResumePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLang(lang)) {
    notFound();
  }
  const config = getSiteConfig();
  const content = getAllContent(lang);
  const labels = getI18nLabels(lang);
  const enabled = new Set(config.enabledSections);

  const hasAbout = Boolean(content.about?.description?.trim());
  const hasExperience = (content.experience?.items || []).length > 0;
  const hasEducation = (content.education?.items || []).length > 0;
  const hasSkills = (content.skills?.categories || []).length > 0;
  const hasProjects = (content.projects?.items || []).length > 0;
  const hasCertifications = (content.certifications?.items || []).length > 0;
  const hasContact =
    Boolean(content.contact?.heading?.trim()) ||
    Boolean(content.contact?.emailLabel?.trim()) ||
    Boolean(content.contact?.linkedinLabel?.trim()) ||
    Boolean(content.contact?.copyright?.trim());

  return (
    <>
      <JsonLd config={config} lang={lang} labels={labels} />
      <ThemeRuntime config={config} />
      <div className="min-h-screen bg-background relative">
        <main className="max-w-[680px] mx-auto px-5 py-14 sm:py-20">
          {enabled.has("hero") && (
            <Hero
              content={content.hero}
              config={config}
              labels={labels}
              lang={lang}
            />
          )}
          {enabled.has("about") && hasAbout && (
            <About content={content.about} title={labels.about} />
          )}
          {enabled.has("experience") && hasExperience && (
            <Experience
              content={content.experience}
              title={labels.experience}
            />
          )}
          {enabled.has("education") && hasEducation && (
            <Education content={content.education} title={labels.education} />
          )}
          {enabled.has("skills") && hasSkills && (
            <Skills content={content.skills} title={labels.skills} />
          )}
          {enabled.has("projects") && hasProjects && (
            <Projects content={content.projects} title={labels.projects} />
          )}
          {enabled.has("certifications") && hasCertifications && (
            <Certifications
              content={content.certifications}
              title={labels.certifications}
            />
          )}
        </main>
        {enabled.has("contact") && hasContact && (
          <Footer content={content.contact} config={config} />
        )}
      </div>
    </>
  );
}
