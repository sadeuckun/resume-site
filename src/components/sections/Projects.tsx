import type { ProjectsContent } from "@/lib/types";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { ArrowIcon, ExternalLinkIcon } from "@/components/ui/Icons";
import { MarkdownText } from "@/components/ui/MarkdownText";
import { fallbackListKey } from "@/lib/listKeys";
import { toSafeExternalHref } from "@/lib/url";

interface ProjectsProps {
  content: ProjectsContent;
  title: string;
}

export function Projects({ content, title }: ProjectsProps) {
  return (
    <section className="py-5">
      <SectionHeader icon={<ArrowIcon />} title={title} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {content.items.map((project, projectIndex) => (
          <div
            key={
              project.id ||
              fallbackListKey([project.title, project.description], projectIndex)
            }
            className="group border border-border rounded-lg p-4 hover:bg-secondary/50 transition-colors"
          >
            <h3 className="text-sm font-semibold text-foreground">
              {project.title}
            </h3>
            <MarkdownText
              text={project.description}
              className="text-xs leading-relaxed text-foreground/70 mt-1.5 whitespace-pre-line"
            />
            <div className="flex flex-wrap gap-1 mt-3">
              {project.tags.filter(Boolean).map((tag, tagIndex) => (
                <Badge key={fallbackListKey([tag], tagIndex)}>{tag}</Badge>
              ))}
            </div>
            {project.links.length > 0 && (
              <div className="flex flex-wrap gap-3 mt-3 pt-3 border-t border-border">
                {project.links.map((link, linkIndex) => {
                  const href = toSafeExternalHref(link.url);
                  if (!href) return null;

                  return (
                    <a
                      key={
                        link.id ||
                        fallbackListKey([link.label, link.url], linkIndex)
                      }
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-foreground hover:text-muted-foreground transition-colors"
                    >
                      {link.label} <ExternalLinkIcon />
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
