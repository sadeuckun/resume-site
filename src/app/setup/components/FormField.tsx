import type { ReactNode } from "react";

interface FormFieldProps {
  label: string;
  helperText?: string;
  children: ReactNode;
}

export function FormField({ label, helperText, children }: FormFieldProps) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium text-foreground">{label}</label>
      {children}
      {helperText ? (
        <p className="text-[10px] text-muted-foreground">{helperText}</p>
      ) : null}
    </div>
  );
}

