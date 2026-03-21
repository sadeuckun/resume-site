import type { ReactNode } from "react";

interface MarkdownTextProps {
  text: string;
  className?: string;
  as?: "p" | "span" | "div";
}

export function MarkdownText({ text, className, as = "p" }: MarkdownTextProps) {
  const nodes: ReactNode[] = [];
  const Element = as;

  const parts = text.split(/\*\*([^*]+)\*\*/g);

  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (!part) continue;

    if (i % 2 === 1) {
      nodes.push(
        <strong key={i} className="font-semibold">
          {part}
        </strong>
      );
    } else {
      nodes.push(part);
    }
  }

  return <Element className={className}>{nodes}</Element>;
}
