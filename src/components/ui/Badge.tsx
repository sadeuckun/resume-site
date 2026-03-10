interface BadgeProps {
  children: React.ReactNode;
}

export function Badge({ children }: BadgeProps) {
  return (
    <span className="px-1.5 py-0.5 text-[10px] bg-secondary rounded text-muted-foreground">
      {children}
    </span>
  );
}
