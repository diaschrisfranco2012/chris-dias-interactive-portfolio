import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { projects, type Project } from "@/data/portfolioData";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { SectionHead } from "./SectionHead";
import { useFinePointer } from "./hooks";

const SPAN: Record<Project["size"], string> = {
  lg: "md:col-span-4 md:row-span-2",
  md: "md:col-span-2 md:row-span-2",
  sm: "md:col-span-3",
  wide: "md:col-span-6",
};

function Card({ p, onOpen }: { p: Project; onOpen: () => void }) {
  const fine = useFinePointer();
  const mx = useMotionValue(0.5), my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-7, 7]), { stiffness: 200, damping: 20 });
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      style={fine ? { rotateX: rx, rotateY: ry, transformPerspective: 900 } : {}}
      onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width); my.set((e.clientY - r.top) / r.height); }}
      onMouseLeave={() => { mx.set(0.5); my.set(0.5); }}
      className={`group relative flex min-h-[240px] flex-col justify-between overflow-hidden rounded-md border border-border bg-card p-6 text-left transition-colors hover:border-primary ${SPAN[p.size]}`}
    >
      <div className="bg-dots pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="relative flex items-start justify-between font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
        <span>{p.code} // {p.year}</span>
        <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" />
      </div>
      <div className="relative">
        <h3 className={`font-display font-extrabold uppercase leading-[0.9] tracking-tight ${p.size === "lg" ? "text-5xl sm:text-7xl" : "text-4xl"}`}>{p.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{p.tagline}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.stack.slice(0, p.size === "lg" || p.size === "wide" ? 7 : 4).map((t, i) => (
            <motion.span key={t} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.05 }}
              className="rounded-full border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors group-hover:border-primary/50">{t}</motion.span>
          ))}
        </div>
      </div>
    </motion.button>
  );
}

export function Projects() {
  const [open, setOpen] = useState<Project | null>(null);
  return (
    <section id="work" data-code="02" className="px-4 py-24 sm:px-6">
      <SectionHead code="02" title="Selected Work" sub="Edge AI, platforms, apps and physical things. Click a card for the dossier." />
      <div className="grid auto-rows-[minmax(240px,auto)] gap-3 md:grid-cols-6">
        {projects.map((p) => <Card key={p.id} p={p} onOpen={() => setOpen(p)} />)}
      </div>
      <Sheet open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <SheetContent className="w-full overflow-y-auto border-border bg-background sm:max-w-xl">
          {open && (
            <div className="space-y-8 pt-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-primary">Project Dossier // {open.code}</p>
                <SheetTitle className="mt-3 font-display text-5xl font-extrabold uppercase leading-none tracking-tight">{open.title}</SheetTitle>
                <SheetDescription className="mt-3 text-base">{open.tagline}</SheetDescription>
              </div>
              <dl className="grid grid-cols-2 gap-4 border-y border-border py-4 font-mono text-xs uppercase tracking-wider">
                <div><dt className="text-muted-foreground">Role</dt><dd className="mt-1">{open.role}</dd></div>
                <div><dt className="text-muted-foreground">Year</dt><dd className="mt-1">{open.year}</dd></div>
              </dl>
              <p className="leading-relaxed text-muted-foreground">{open.description}</p>
              <div>
                <h4 className="mb-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Breakdown</h4>
                <ul className="space-y-2">
                  {open.highlights.map((h, i) => (
                    <li key={h} className="flex gap-3 text-sm"><span className="font-mono text-primary">{String(i + 1).padStart(2, "0")}</span>{h}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="mb-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Tech Stack</h4>
                <div className="flex flex-wrap gap-2">{open.stack.map((t) => <span key={t} className="rounded-full bg-secondary px-3 py-1 font-mono text-[11px] uppercase">{t}</span>)}</div>
              </div>
              <div className="flex flex-wrap gap-3">
                {open.github && <a href={open.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-mono text-xs uppercase tracking-widest text-primary-foreground"><Github className="h-4 w-4" /> GitHub</a>}
                {open.live && <a href={open.live} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-foreground px-5 py-3 font-mono text-xs uppercase tracking-widest"><ExternalLink className="h-4 w-4" /> Live</a>}
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </section>
  );
}
