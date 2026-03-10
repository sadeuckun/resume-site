import type { AboutContent } from "@/lib/types";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MailIcon } from "@/components/ui/Icons";
import { MarkdownText } from "@/components/ui/MarkdownText";

interface AboutProps {
  content: AboutContent;
  title: string;
}

export function About({ content, title }: AboutProps) {
  return (
    <section className="py-5">
      <SectionHeader icon={<MailIcon />} title={title} />
      <MarkdownText
        text={content.description}
        className="text-sm leading-relaxed text-foreground/80 whitespace-pre-line"
      />
    </section>
  );
}
