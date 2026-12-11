import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Plus } from "lucide-react";
import { milestones, timeline } from "@/data/portfolioData";
import { SectionHead } from "./SectionHead";

export function Experience() {
  const [open, setOpen] = useState<number | null>(0);
  const row = [...milestones, ...milestones];
  return (
    <section id="experience" data-code="03" className="py-24">
      <div className="group overflow-hidden border-y border-border bg-primary py-5 text-primary-foreground">
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap group-hover:[animation-play-state:paused]">
          {row.map((m, i) => (
            <span key={i} className="flex items-center gap-10 font-display text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">{m}<span aria-hidden>✦</span></span>
          ))}
        </div>
      </div>
      <div className="px-4 pt-24 sm:px-6">
        <SectionHead code="03" title="Experience" sub="Programs, leadership and the work in between." />
        <div className="border-t border-border">
          {timeline.map((t, i) => (
            <div key={t.org} className="border-b border-border">
              <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}
                className="group grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-6 text-left md:grid-cols-[120px_minmax(0,1fr)_minmax(0,1fr)_auto]">
                <span className="hidden font-mono text-xs text-muted-foreground md:block">{t.period}</span>
                <span className="min-w-0 font-display text-2xl font-bold uppercase tracking-tight transition-colors group-hover:text-primary sm:text-3xl">{t.org}</span>
                <span className="hidden min-w-0 font-mono text-xs uppercase tracking-wider text-muted-foreground md:block">{t.role}</span>
                <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="shrink-0 rounded-full border border-border p-2"><Plus className="h-4 w-4" /></motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
                    <div className="pb-6 md:pl-[136px]">
                      <p className="mb-2 font-mono text-xs uppercase tracking-wider text-primary md:hidden">{t.role} · {t.period}</p>
                      <p className="max-w-2xl text-muted-foreground">{t.detail}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
