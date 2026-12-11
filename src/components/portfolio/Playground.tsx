import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Layers, RotateCcw, Shuffle } from "lucide-react";
import { skills } from "@/data/portfolioData";
import { SectionHead } from "./SectionHead";

const BW = 150, BH = 52, GAP = 10;

function seeded(i: number) { const x = Math.sin(i * 9301 + 49297) * 233280; return x - Math.floor(x); }

export function Playground() {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 900, h: 420 });
  const [mode, setMode] = useState<"scatter" | "stack">("scatter");
  const [seed, setSeed] = useState(0);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => { if (e) setSize({ w: e.contentRect.width, h: e.contentRect.height }); });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const bw = Math.min(BW, (size.w - GAP * 3) / 2);
  const pos = (i: number) => {
    if (mode === "stack") {
      const perRow = Math.max(1, Math.floor((size.w - GAP) / (bw + GAP)));
      const row = Math.floor(i / perRow), col = i % perRow;
      return { x: GAP + col * (bw + GAP), y: size.h - (row + 1) * (BH + GAP) };
    }
    const cols = size.w < 640 ? 2 : 4, rows = Math.ceil(skills.length / cols);
    const cw = size.w / cols, ch = size.h / rows;
    const col = (i + seed) % cols, row = Math.floor(i / cols);
    return {
      x: col * cw + seeded(i + seed * 13) * Math.max(0, cw - bw - 8) + 4,
      y: row * ch + seeded(i * 7 + seed * 3 + 1) * Math.max(0, ch - BH - 8) + 4,
    };
  };

  return (
    <section id="playground" data-code="01" className="px-4 py-24 sm:px-6">
      <SectionHead code="01" title="Skill Playground" sub="Grab, toss and rearrange. Physics included. Stacking optional." />
      <div className="mb-4 flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-widest">
        <button onClick={() => setMode((m) => (m === "scatter" ? "stack" : "scatter"))} className="flex items-center gap-2 rounded-full border border-border px-4 py-2 transition-colors hover:border-primary hover:text-primary">
          {mode === "scatter" ? <Layers className="h-3.5 w-3.5" /> : <Shuffle className="h-3.5 w-3.5" />} {mode === "scatter" ? "Gravity / Stack" : "Zero-G / Scatter"}
        </button>
        <button onClick={() => { setMode("scatter"); setSeed((s) => s + 1); }} className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-primary-foreground">
          <RotateCcw className="h-3.5 w-3.5" /> Reset Grid
        </button>
      </div>
      <div ref={box} className="bg-dots relative h-[460px] overflow-hidden rounded-md border border-border bg-card sm:h-[420px]">
        <span className="pointer-events-none absolute left-4 top-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Sandbox // {mode} mode</span>
        {skills.map((s, i) => {
          const p = pos(i);
          return (
            <motion.div
              key={`${s}-${seed}`}
              drag
              dragConstraints={box}
              dragElastic={0.25}
              dragTransition={{ bounceStiffness: 400, bounceDamping: 18, power: 0.4 }}
              initial={{ x: p.x, y: -80, opacity: 0 }}
              animate={{ x: p.x, y: p.y, opacity: 1 }}
              transition={{ type: "spring", stiffness: 140, damping: 14, delay: i * 0.03 }}
              whileHover={{ scale: 1.06 }}
              whileDrag={{ scale: 1.12, rotate: -4, zIndex: 10 }}
              style={{ width: bw, height: BH }}
              className="absolute left-0 top-0 flex cursor-grab touch-none select-none items-center justify-center rounded-full border border-foreground/30 bg-background font-display text-sm font-bold uppercase tracking-tight shadow-lg active:cursor-grabbing hover:border-primary hover:text-primary"
            >
              {s}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
