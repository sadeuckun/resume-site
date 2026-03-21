import type { SkillsContent } from "@/lib/types";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CodeIcon } from "@/components/ui/Icons";
import { fallbackListKey } from "@/lib/listKeys";

interface SkillsProps {
  content: SkillsContent;
  title: string;
}

export function Skills({ content, title }: SkillsProps) {
  return (
    <section className="py-5">
      <SectionHeader icon={<CodeIcon />} title={title} />
      <div className="mt-1.5 space-y-1.5">
        {content.categories.map((cat, index) => (
          <div
            key={cat.id || fallbackListKey([cat.category, cat.items], index)}
            className="flex gap-4 text-sm"
          >
            <span className="shrink-0 w-24 text-xs sm:text-[13px] font-semibold text-foreground pt-0.5">
              {cat.category}
            </span>
            <p className="text-xs sm:text-[13px] font-medium text-foreground/80 leading-relaxed">
              {cat.items}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
