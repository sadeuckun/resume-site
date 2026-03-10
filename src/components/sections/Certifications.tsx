import type { CertificationsContent } from "@/lib/types";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MedalIcon } from "@/components/ui/Icons";

interface CertificationsProps {
  content: CertificationsContent;
  title: string;
}

export function Certifications({ content, title }: CertificationsProps) {
  return (
    <section className="py-5">
      <SectionHeader icon={<MedalIcon />} title={title} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5">
        {content.items.map((cert) => (
          <div
            key={cert.name}
            className="flex items-baseline justify-between gap-2 text-xs py-1"
          >
            <span className="text-foreground/80 truncate">{cert.name}</span>
            <span className="flex-shrink-0 text-muted-foreground/60">
              {cert.issuer}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
