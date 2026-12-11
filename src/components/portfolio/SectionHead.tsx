export function SectionHead({ code, title, sub }: { code: string; title: string; sub?: string }) {
  return (
    <div className="mb-10 grid gap-4 border-b border-border pb-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-widest text-primary">SEC // {code}</p>
        <h2 className="mt-2 font-display text-5xl font-extrabold uppercase leading-none tracking-tight sm:text-7xl">{title}</h2>
      </div>
      {sub && <p className="max-w-sm font-mono text-xs uppercase tracking-wider text-muted-foreground">{sub}</p>}
    </div>
  );
}
