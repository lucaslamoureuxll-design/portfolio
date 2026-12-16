export function TechBadge({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center rounded-full border-[1.5px] border-ink bg-background px-2.5 py-0.5 text-xs font-semibold text-foreground">
      {children}
    </span>
  );
}
