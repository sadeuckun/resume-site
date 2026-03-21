import type { ExperienceContent } from "@/lib/types";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { BriefcaseIcon } from "@/components/ui/Icons";
import { MarkdownText } from "@/components/ui/MarkdownText";
import { fallbackListKey } from "@/lib/listKeys";

interface ExperienceProps {
  content: ExperienceContent;
  title: string;
}

export function Experience({ content, title }: ExperienceProps) {
  return (
    <section className="py-5">
      <SectionHeader icon={<BriefcaseIcon />} title={title} />
      <div className="space-y-8">
        {content.items.map((item, itemIndex) => (
          <div
            key={
              item.id ||
              fallbackListKey([item.company, item.title, item.period], itemIndex)
            }
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-0.5">
                  {item.company}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {item.badge && (
                  <span className="text-[10px] px-1.5 py-0.5 bg-primary text-primary-foreground rounded font-medium">
                    {item.badge}
                  </span>
                )}
                <span className="text-xs text-muted-foreground">
                  {item.period}
                </span>
              </div>
            </div>
            <div className="mt-3 space-y-4">
              {item.description && (
                <MarkdownText
                  text={item.description}
                  className="text-sm text-foreground/80 whitespace-pre-line"
                />
              )}
              {item.projects.map((project, projectIndex) => (
                <div
                  key={
                    project.id ||
                    fallbackListKey(
                      [project.name, project.description],
                      projectIndex
                    )
                  }
                >
                  <p className="text-sm">
                    <span className="font-medium text-foreground">
                      {project.name}
                    </span>
                    {project.description && (
                      <>
                        <span className="text-foreground/60">{" — "}</span>
                        <MarkdownText
                          as="span"
                          text={project.description}
                          className="text-foreground/60 whitespace-pre-line"
                        />
                      </>
                    )}
                  </p>
                  <ul className="mt-1.5 space-y-1">
                    {project.details.map((detail, i) => {
                      const text =
                        typeof detail === "string"
                          ? detail
                          : detail != null
                          ? Object.values(detail as Record<string, unknown>).join(
                              ""
                            )
                          : "";
                      return (
                        <li
                          key={i}
                          className="relative pl-3.5 text-xs leading-relaxed text-foreground/70 before:content-[''] before:absolute before:left-0 before:top-[7px] before:w-1 before:h-1 before:rounded-full before:bg-muted-foreground/40"
                        >
                          <MarkdownText text={text} />
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
