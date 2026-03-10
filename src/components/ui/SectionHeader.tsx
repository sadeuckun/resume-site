import type { ReactNode } from "react";

interface SectionHeaderProps {
  icon: ReactNode;
  title: string;
}

export function SectionHeader({ icon, title }: SectionHeaderProps) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <span className="text-base text-foreground">{icon}</span>
      <h2 className="text-sm sm:text-base font-semibold tracking-[0.18em] uppercase text-foreground">
        {title}
      </h2>
      <div className="flex-1 h-px bg-border" />
    </div>
  );
}
