import { motion } from "framer-motion";
import { THEMES, useTheme } from "./theme";

export function Nav() {
  const { theme, setTheme } = useTheme();
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background/70 backdrop-blur-md">
      <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#hero" className="font-display text-lg font-extrabold tracking-tight">CD<span className="text-primary">.</span></a>
        <nav className="hidden items-center gap-6 font-mono text-[11px] uppercase tracking-widest text-muted-foreground md:flex">
          {[["playground", "Skills"], ["work", "Work"], ["experience", "Experience"], ["contact", "Contact"]].map(([id, l]) => (
            <a key={id} href={`#${id}`} className="transition-colors hover:text-primary">{l}</a>
          ))}
        </nav>
        <div role="radiogroup" aria-label="Theme" className="flex rounded-full border border-border bg-card p-1">
          {THEMES.map((t) => (
            <button key={t.id} role="radio" aria-checked={theme === t.id} onClick={() => setTheme(t.id)}
              className="relative rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider sm:px-3">
              {theme === t.id && <motion.span layoutId="theme-pill" className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
              <span className={`relative ${theme === t.id ? "text-primary-foreground" : "text-muted-foreground"}`}>{t.label}</span>
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
