import type { TextareaHTMLAttributes } from "react";
import { useRef } from "react";

type RichTextFieldProps = {
  value: string;
  onChange: (next: string) => void;
} & Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  "value" | "onChange"
>;

export function RichTextField({ value, onChange, ...props }: RichTextFieldProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const toggleBold = () => {
    const el = textareaRef.current;
    if (!el) return;

    const start = el.selectionStart ?? 0;
    const end = el.selectionEnd ?? 0;

    if (start === end) {
      const nextValue =
        value.slice(0, start) + "****" + value.slice(end);
      onChange(nextValue);
      requestAnimationFrame(() => {
        el.focus();
        const cursor = start + 2;
        el.setSelectionRange(cursor, cursor);
      });
      return;
    }

    const selected = value.slice(start, end);
    const hasBold =
      selected.startsWith("**") && selected.endsWith("**");

    let nextValue: string;
    let nextStart: number;
    let nextEnd: number;

    if (hasBold) {
      const unwrapped = selected.slice(2, selected.length - 2);
      nextValue = value.slice(0, start) + unwrapped + value.slice(end);
      nextStart = start;
      nextEnd = start + unwrapped.length;
    } else {
      const wrapped = `**${selected}**`;
      nextValue = value.slice(0, start) + wrapped + value.slice(end);
      nextStart = start;
      nextEnd = start + wrapped.length;
    }

    onChange(nextValue);

    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(nextStart, nextEnd);
    });
  };

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-1.5 py-0.5 text-[10px] text-muted-foreground">
          <span className="opacity-70">Markdown:</span>
          <span className="font-semibold">**bold**</span>
        </div>
        <button
          type="button"
          onClick={toggleBold}
          className="inline-flex h-6 items-center rounded-md border border-border bg-background px-2 text-[11px] font-semibold tracking-wide text-foreground hover:bg-secondary/60"
        >
          B
        </button>
      </div>
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 resize-y"
        {...props}
      />
    </div>
  );
}

