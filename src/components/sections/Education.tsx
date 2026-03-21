import type { EducationContent } from "@/lib/types";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GraduationIcon } from "@/components/ui/Icons";
import { MarkdownText } from "@/components/ui/MarkdownText";
import { fallbackListKey } from "@/lib/listKeys";

interface EducationProps {
  content: EducationContent;
  title: string;
}

export function Education({ content, title }: EducationProps) {
  return (
    <section className="py-5">
      <SectionHeader icon={<GraduationIcon />} title={title} />
      <div className="space-y-3">
        {content.items.map((item, index) => (
          <div
            key={
              item.id ||
              fallbackListKey([item.institution, item.degree, item.period], index)
            }
            className="group flex items-start justify-between gap-4"
          >
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-foreground">
                {item.degree}
              </h3>
              <p className="text-xs text-muted-foreground">
                {item.institution}
              </p>
              {item.note && (
                <MarkdownText
                  text={item.note}
                  className="mt-1 text-[11px] font-medium text-foreground/60"
                />
              )}
            </div>
            <div className="text-right shrink-0">
              <p className="text-xs text-muted-foreground">{item.period}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
