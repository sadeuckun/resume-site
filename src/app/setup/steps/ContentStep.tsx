import type { FormData, SetupContentState } from "../types";
import { LangTabs } from "../components/LangTabs";
import { FormField } from "../components/FormField";
import { DynamicList } from "../components/DynamicList";
import { RichTextField } from "../components/RichTextField";
import { getSetupLabels, type SetupUiLang } from "../i18n";

type SectionKey =
  | "hero"
  | "about"
  | "experience"
  | "education"
  | "skills"
  | "projects"
  | "certifications"
  | "contact";

interface ContentStepProps {
  section: SectionKey;
  formData: FormData;
  content: SetupContentState;
  onChange: (content: SetupContentState) => void;
  activeLang: string;
  onActiveLangChange: (lang: string) => void;
  uiLang: SetupUiLang;
}

const createId = () =>
  `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

export function ContentStep({
  section,
  formData,
  content,
  onChange,
  activeLang,
  onActiveLangChange,
  uiLang,
}: ContentStepProps) {
  const languages = formData.languages;
  const labels = getSetupLabels(uiLang).content;

  const setLangContent = (lang: string, value: unknown) => {
    onChange({
      ...content,
      [lang]: {
        ...(content[lang] || {}),
        [section]: value,
      },
    });
  };

  const syncOrderForArrayField = (
    sectionKey: SectionKey,
    field: "items" | "categories",
    lang: string,
    nextArray: unknown[]
  ) => {
    const nextContent: SetupContentState = { ...content };

    const currentActive =
      ((nextContent[lang] || {})[sectionKey] as
        | { [key: string]: unknown }
        | undefined) || {};
    const previousArray = (currentActive[field] as unknown[]) || [];

    const indexMap = nextArray.map((item) =>
      previousArray.indexOf(item)
    );

    for (const l of languages) {
      const currentSection =
        ((nextContent[l] || {})[sectionKey] as
          | { [key: string]: unknown }
          | undefined) || {};
      const otherArray = (currentSection[field] as unknown[]) || [];

      let updatedArray: unknown[];
      if (
        l === lang ||
        otherArray.length !== previousArray.length ||
        otherArray.length === 0
      ) {
        updatedArray = l === lang ? nextArray : otherArray;
      } else {
        updatedArray = indexMap.map((fromIndex, fallbackIndex) => {
          if (
            typeof fromIndex === "number" &&
            fromIndex >= 0 &&
            fromIndex < otherArray.length
          ) {
            return otherArray[fromIndex];
          }
          return otherArray[fallbackIndex] ?? null;
        });
      }

      nextContent[l] = {
        ...(nextContent[l] || {}),
        [sectionKey]: {
          ...currentSection,
          [field]: updatedArray,
        },
      };
    }

    onChange(nextContent);
  };

  const langContentFor = (lang: string) =>
    ((content[lang] || {})[section] as Record<string, unknown> | undefined) ||
    {};

  const renderHero = (lang: string) => {
    const value = langContentFor(lang) as {
      name?: string;
      title?: string;
      cvButtonText?: string;
    };

    return (
      <div className="space-y-4">
        <FormField label={labels.hero.nameOverrideLabel}>
          <input
            type="text"
            value={value.name ?? ""}
            onChange={(e) =>
              setLangContent(lang, { ...value, name: e.target.value })
            }
            placeholder={formData.name}
            className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
          />
        </FormField>
        <FormField label={labels.hero.titleOverrideLabel}>
          <input
            type="text"
            value={value.title ?? ""}
            onChange={(e) =>
              setLangContent(lang, { ...value, title: e.target.value })
            }
            placeholder={formData.title}
            className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
          />
        </FormField>
        <FormField label={labels.hero.cvButtonTextLabel}>
          <input
            type="text"
            value={value.cvButtonText ?? ""}
            onChange={(e) =>
              setLangContent(lang, { ...value, cvButtonText: e.target.value })
            }
            placeholder={labels.hero.cvButtonTextPlaceholder}
            className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
          />
        </FormField>
      </div>
    );
  };

  const renderAbout = (lang: string) => {
    const value = langContentFor(lang) as { description?: string };
    return (
      <FormField label={labels.about.descriptionLabel}>
        <RichTextField
          value={value.description ?? ""}
          onChange={(next) =>
            setLangContent(lang, { ...value, description: next })
          }
          rows={6}
        />
      </FormField>
    );
  };

  const renderExperience = (lang: string) => {
    const value = langContentFor(lang) as {
      items?: {
        id?: string;
        title?: string;
        company?: string;
        period?: string;
        description?: string;
        badge?: string;
        projects?: {
          id?: string;
          name?: string;
          description?: string;
          details?: string[];
        }[];
      }[];
    };

    const items = value.items || [];

    return (
      <DynamicList
        sortable
        items={items}
        onChange={(next) =>
          syncOrderForArrayField("experience", "items", lang, next)
        }
        createItem={() => ({
          id: createId(),
          title: "",
          company: "",
          period: "",
          badge: "",
          projects: [],
        })}
        addLabel={labels.experience.addExperience}
        renderItem={({ item, index, updateItem, remove, dragHandleProps }) => (
          <div
            key={item.id || index}
            className="border border-border rounded-md p-3 space-y-3"
          >
            <div className="flex justify-between items-center gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  {...dragHandleProps}
                  className="flex h-7 w-6 items-center justify-center rounded-md border border-border bg-background text-[10px] text-muted-foreground cursor-grab active:cursor-grabbing"
                  aria-label="Reorder experience"
                >
                  ☰
                </button>
                <span className="text-xs font-medium text-muted-foreground">
                  {labels.experience.experienceTitlePrefix} {index + 1}
                </span>
              </div>
              <button
                type="button"
                onClick={remove}
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                {getSetupLabels(uiLang).common.remove}
              </button>
            </div>
            <FormField label={labels.experience.titleLabel}>
              <input
                type="text"
                value={item.title ?? ""}
                onChange={(e) => updateItem({ title: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
            </FormField>
            <FormField label={labels.experience.companyLabel}>
              <input
                type="text"
                value={item.company ?? ""}
                onChange={(e) => updateItem({ company: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
            </FormField>
            <FormField label={labels.experience.periodLabel}>
              <input
                type="text"
                value={item.period ?? ""}
                onChange={(e) => updateItem({ period: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
            </FormField>
            <FormField label={labels.experience.roleDescriptionLabel}>
              <RichTextField
                value={item.description ?? ""}
                onChange={(next) => updateItem({ description: next })}
                rows={3}
              />
            </FormField>
            <FormField label={labels.experience.badgeLabel}>
              <input
                type="text"
                value={item.badge ?? ""}
                onChange={(e) => updateItem({ badge: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
            </FormField>

            <DynamicList
              items={item.projects || []}
              onChange={(projects) => updateItem({ projects })}
              createItem={() => ({
                id: createId(),
                name: "",
                description: "",
                details: [],
              })}
              addLabel={labels.experience.addProject}
              sortable
              renderItem={({ item: project, index: pIndex, updateItem: updateProject, remove: removeProject, dragHandleProps }) => (
                <div
                  key={project.id || pIndex}
                  className="border border-border rounded-md p-3 space-y-3 bg-secondary/20"
                >
                  <div className="flex justify-between items-center gap-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        {...dragHandleProps}
                        className="flex h-7 w-6 items-center justify-center rounded-md border border-border bg-background text-[10px] text-muted-foreground cursor-grab active:cursor-grabbing"
                        aria-label="Reorder experience project"
                      >
                        ☰
                      </button>
                      <span className="text-xs font-medium text-muted-foreground">
                        {labels.experience.projectTitlePrefix} {pIndex + 1}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={removeProject}
                      className="text-xs text-muted-foreground hover:text-foreground"
                    >
                      {getSetupLabels(uiLang).common.remove}
                    </button>
                  </div>
                  <FormField label={labels.experience.projectNameLabel}>
                    <input
                      type="text"
                      value={project.name ?? ""}
                      onChange={(e) =>
                        updateProject({ name: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
                    />
                  </FormField>
                  <FormField label={labels.experience.projectDescriptionLabel}>
                    <RichTextField
                      value={project.description ?? ""}
                      onChange={(next) =>
                        updateProject({ description: next })
                      }
                      rows={3}
                    />
                  </FormField>
                  <DynamicList
                    items={project.details || []}
                    onChange={(details) => updateProject({ details })}
                    createItem={() => ""}
                    addLabel={labels.experience.addDetail}
                    merge={false}
                    renderItem={({ item: detail, index: dIndex, updateItem: updateDetail, remove: removeDetail }) => (
                      <div
                        key={dIndex}
                        className="flex items-center gap-2"
                      >
                        <input
                          type="text"
                          value={detail as string}
                          onChange={(e) => updateDetail(e.target.value as never)}
                          className="flex-1 px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
                        />
                        <button
                          type="button"
                          onClick={removeDetail}
                          className="px-2 py-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
                        >
                          ✕
                        </button>
                      </div>
                    )}
                  />
                </div>
              )}
            />
          </div>
        )}
      />
    );
  };

  const renderEducation = (lang: string) => {
    const value = langContentFor(lang) as {
      items?: {
        id?: string;
        degree?: string;
        institution?: string;
        period?: string;
        note?: string;
      }[];
    };

    const items = value.items || [];

    return (
      <DynamicList
        sortable
        items={items}
        onChange={(next) =>
          syncOrderForArrayField("education", "items", lang, next)
        }
        createItem={() => ({
          id: createId(),
          degree: "",
          institution: "",
          period: "",
          note: "",
        })}
        addLabel={labels.education.addEducation}
        renderItem={({ item, index, updateItem, remove, dragHandleProps }) => (
          <div
            key={item.id || index}
            className="border border-border rounded-md p-3 space-y-3"
          >
            <div className="flex justify-between items-center gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  {...dragHandleProps}
                  className="flex h-7 w-6 items-center justify-center rounded-md border border-border bg-background text-[10px] text-muted-foreground cursor-grab active:cursor-grabbing"
                  aria-label="Reorder education"
                >
                  ☰
                </button>
                <span className="text-xs font-medium text-muted-foreground">
                  {labels.education.educationTitlePrefix} {index + 1}
                </span>
              </div>
              <button
                type="button"
                onClick={remove}
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                {getSetupLabels(uiLang).common.remove}
              </button>
            </div>
            <FormField label={labels.education.degreeLabel}>
              <input
                type="text"
                value={item.degree ?? ""}
                onChange={(e) => updateItem({ degree: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
            </FormField>
            <FormField label={labels.education.institutionLabel}>
              <input
                type="text"
                value={item.institution ?? ""}
                onChange={(e) => updateItem({ institution: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
            </FormField>
            <FormField label={labels.education.periodLabel}>
              <input
                type="text"
                value={item.period ?? ""}
                onChange={(e) => updateItem({ period: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
            </FormField>
            <FormField label={labels.education.noteLabel}>
              <RichTextField
                value={item.note ?? ""}
                onChange={(next) => updateItem({ note: next })}
                rows={3}
              />
            </FormField>
          </div>
        )}
      />
    );
  };

  const renderSkills = (lang: string) => {
    const value = langContentFor(lang) as {
      categories?: { id?: string; category?: string; items?: string }[];
    };
    const categories = value.categories || [];

    return (
      <DynamicList
        sortable
        items={categories}
        onChange={(next) =>
          syncOrderForArrayField("skills", "categories", lang, next)
        }
        createItem={() => ({ id: createId(), category: "", items: "" })}
        addLabel={labels.skills.addCategory}
        renderItem={({ item, index, updateItem, remove, dragHandleProps }) => (
          <div
            key={item.id || index}
            className="border border-border rounded-md p-3 space-y-3"
          >
            <div className="flex justify-between items-center gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  {...dragHandleProps}
                  className="flex h-7 w-6 items-center justify-center rounded-md border border-border bg-background text-[10px] text-muted-foreground cursor-grab active:cursor-grabbing"
                  aria-label="Reorder skills category"
                >
                  ☰
                </button>
                <span className="text-xs font-medium text-muted-foreground">
                  {labels.skills.categoryTitlePrefix} {index + 1}
                </span>
              </div>
              <button
                type="button"
                onClick={remove}
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                {getSetupLabels(uiLang).common.remove}
              </button>
            </div>
            <FormField label={labels.skills.categoryNameLabel}>
              <input
                type="text"
                value={item.category ?? ""}
                onChange={(e) => updateItem({ category: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
            </FormField>
            <FormField label={labels.skills.itemsLabel}>
              <input
                type="text"
                value={item.items ?? ""}
                onChange={(e) => updateItem({ items: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
            </FormField>
          </div>
        )}
      />
    );
  };

  const renderProjects = (lang: string) => {
    const value = langContentFor(lang) as {
      items?: {
        id?: string;
        title?: string;
        description?: string;
        tags?: string[];
        links?: { id?: string; label?: string; url?: string }[];
      }[];
    };

    const items = value.items || [];

    return (
      <DynamicList
        sortable
        items={items}
        onChange={(next) =>
          syncOrderForArrayField("projects", "items", lang, next)
        }
        createItem={() => ({
          id: createId(),
          title: "",
          description: "",
          tags: [],
          links: [],
        })}
        addLabel={labels.projects.addProject}
        renderItem={({ item, index, updateItem, remove, dragHandleProps }) => (
          <div
            key={item.id || index}
            className="border border-border rounded-md p-3 space-y-3"
          >
            <div className="flex justify-between items-center gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  {...dragHandleProps}
                  className="flex h-7 w-6 items-center justify-center rounded-md border border-border bg-background text-[10px] text-muted-foreground cursor-grab active:cursor-grabbing"
                  aria-label="Reorder project"
                >
                  ☰
                </button>
                <span className="text-xs font-medium text-muted-foreground">
                  {labels.projects.projectTitlePrefix} {index + 1}
                </span>
              </div>
              <button
                type="button"
                onClick={remove}
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                {getSetupLabels(uiLang).common.remove}
              </button>
            </div>
            <FormField label={labels.projects.titleLabel}>
              <input
                type="text"
                value={item.title ?? ""}
                onChange={(e) => updateItem({ title: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
            </FormField>
            <FormField label={labels.projects.descriptionLabel}>
              <textarea
                value={item.description ?? ""}
                onChange={(e) =>
                  updateItem({ description: e.target.value })
                }
                rows={3}
                className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 resize-y"
              />
            </FormField>
            <FormField label={labels.projects.tagsLabel}>
              <input
                type="text"
                value={(item.tags || []).join(", ")}
                onChange={(e) => {
                  const raw = e.target.value;
                  const hasTrailingComma = /,\s*$/.test(raw);
                  const tags = raw
                    .split(",")
                    .map((v) => v.trim())
                    .filter(Boolean);

                  if (hasTrailingComma) {
                    tags.push("");
                  }

                  updateItem({ tags });
                }}
                className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
            </FormField>
            <DynamicList
              items={item.links || []}
              onChange={(links) => updateItem({ links })}
              createItem={() => ({ id: createId(), label: "", url: "" })}
              addLabel={labels.projects.addLink}
              renderItem={({ item: link, index: lIndex, updateItem: updateLink, remove: removeLink }) => (
                <div
                  key={link.id || lIndex}
                  className="flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={link.label ?? ""}
                    onChange={(e) =>
                      updateLink({ label: e.target.value })
                    }
                    placeholder={labels.projects.linkLabelPlaceholder}
                    className="w-32 px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
                  />
                  <input
                    type="url"
                    value={link.url ?? ""}
                    onChange={(e) => updateLink({ url: e.target.value })}
                    placeholder={labels.projects.linkUrlPlaceholder}
                    className="flex-1 px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
                  />
                  <button
                    type="button"
                    onClick={removeLink}
                    className="px-2 py-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    ✕
                  </button>
                </div>
              )}
            />
          </div>
        )}
      />
    );
  };

  const renderCertifications = (lang: string) => {
    const value = langContentFor(lang) as {
      items?: { id?: string; name?: string; issuer?: string }[];
    };
    const items = value.items || [];

    return (
      <DynamicList
        sortable
        items={items}
        onChange={(next) =>
          syncOrderForArrayField("certifications", "items", lang, next)
        }
        createItem={() => ({ id: createId(), name: "", issuer: "" })}
        addLabel={labels.certifications.addCertification}
        renderItem={({ item, index, updateItem, remove, dragHandleProps }) => (
          <div
            key={item.id || index}
            className="border border-border rounded-md p-3 space-y-3"
          >
            <div className="flex justify-between items-center gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  {...dragHandleProps}
                  className="flex h-7 w-6 items-center justify-center rounded-md border border-border bg-background text-[10px] text-muted-foreground cursor-grab active:cursor-grabbing"
                  aria-label="Reorder certification"
                >
                  ☰
                </button>
                <span className="text-xs font-medium text-muted-foreground">
                  {labels.certifications.certificationTitlePrefix} {index + 1}
                </span>
              </div>
              <button
                type="button"
                onClick={remove}
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                {getSetupLabels(uiLang).common.remove}
              </button>
            </div>
            <FormField label={labels.certifications.nameLabel}>
              <input
                type="text"
                value={item.name ?? ""}
                onChange={(e) => updateItem({ name: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
            </FormField>
            <FormField label={labels.certifications.issuerLabel}>
              <input
                type="text"
                value={item.issuer ?? ""}
                onChange={(e) => updateItem({ issuer: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
            </FormField>
          </div>
        )}
      />
    );
  };

  const renderContact = (lang: string) => {
    const value = langContentFor(lang) as {
      heading?: string;
      emailLabel?: string;
      linkedinLabel?: string;
      copyright?: string;
    };

    return (
      <div className="space-y-4">
        <FormField label={labels.contact.headingLabel}>
          <input
            type="text"
            value={value.heading ?? ""}
            onChange={(e) =>
              setLangContent(lang, { ...value, heading: e.target.value })
            }
            placeholder={labels.contact.headingPlaceholder}
            className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
          />
        </FormField>
        <FormField label={labels.contact.emailLabel}>
          <input
            type="text"
            value={value.emailLabel ?? ""}
            onChange={(e) =>
              setLangContent(lang, { ...value, emailLabel: e.target.value })
            }
            placeholder={labels.contact.emailPlaceholder}
            className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
          />
        </FormField>
        <FormField label={labels.contact.linkedinLabel}>
          <input
            type="text"
            value={value.linkedinLabel ?? ""}
            onChange={(e) =>
              setLangContent(lang, { ...value, linkedinLabel: e.target.value })
            }
            placeholder={labels.contact.linkedinPlaceholder}
            className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
          />
        </FormField>
        <FormField label={labels.contact.copyrightLabel}>
          <input
            type="text"
            value={value.copyright ?? ""}
            onChange={(e) =>
              setLangContent(lang, { ...value, copyright: e.target.value })
            }
            placeholder={`© ${new Date().getFullYear()} ${formData.name}`}
            className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
          />
        </FormField>
      </div>
    );
  };

  const renderSection = (lang: string) => {
    switch (section) {
      case "hero":
        return renderHero(lang);
      case "about":
        return renderAbout(lang);
      case "experience":
        return renderExperience(lang);
      case "education":
        return renderEducation(lang);
      case "skills":
        return renderSkills(lang);
      case "projects":
        return renderProjects(lang);
      case "certifications":
        return renderCertifications(lang);
      case "contact":
        return renderContact(lang);
      default:
        return null;
    }
  };

  return (
    <div className="space-y-4">
      <LangTabs
        languages={languages}
        activeLang={activeLang}
        onChange={onActiveLangChange}
      />
      {renderSection(activeLang)}
    </div>
  );
}
