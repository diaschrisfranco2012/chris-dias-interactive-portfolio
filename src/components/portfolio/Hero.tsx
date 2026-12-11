import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDownRight, Gamepad2 } from "lucide-react";
import { profile } from "@/data/portfolioData";
import { Magnetic } from "./Magnetic";
import { useFinePointer, useScramble } from "./hooks";

export function Hero({ onPlay }: { onPlay: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const fine = useFinePointer();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 80, damping: 20 });
  const sy = useSpring(my, { stiffness: 80, damping: 20 });
  const rotY = useTransform(sx, [0, 1], [-6, 6]);
  const rotX = useTransform(sy, [0, 1], [5, -5]);
  const tx = useTransform(sx, [0, 1], [-18, 18]);
  const roleText = profile.roles.join(" • ");
  const { out, run } = useScramble(roleText);

  return (
    <section
      id="hero"
      data-code="00"
      ref={ref}
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
        if (fine) { mx.set((e.clientX - r.left) / r.width); my.set((e.clientY - r.top) / r.height); }
      }}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden px-4 pb-20 pt-24 sm:px-6"
    >
      <div className="bg-dots pointer-events-none absolute inset-0" />
      <div
        className="bg-dots-glow pointer-events-none absolute inset-0 opacity-90"
        style={{ maskImage: "radial-gradient(180px circle at var(--mx, -500px) var(--my, -500px), black, transparent)", WebkitMaskImage: "radial-gradient(180px circle at var(--mx, -500px) var(--my, -500px), black, transparent)" }}
      />
      <div className="relative flex items-start justify-between font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
        <span>Portfolio — v2026<br /><span className="text-foreground">{profile.location}</span></span>
        <span className="text-right">Status<br /><span className="inline-flex items-center gap-2 text-primary"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />Available for builds</span></span>
      </div>

      <motion.div style={{ rotateX: rotX, rotateY: rotY, x: tx, transformPerspective: 1200 }} className="relative my-10">
        <motion.h1
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[19vw] font-extrabold uppercase leading-[0.82] tracking-[-0.04em]"
        >
          Chris<br /><span className="text-outline transition-colors duration-500 hover:text-primary">Dias</span><span className="text-primary">.</span>
        </motion.h1>
        <p onMouseEnter={run} className="mt-6 cursor-default font-mono text-xs tracking-[0.2em] text-primary sm:text-sm">{out}</p>
      </motion.div>

      <div className="relative grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <p className="max-w-xl text-base text-muted-foreground sm:text-lg">{profile.intro}</p>
        <div className="flex flex-wrap gap-3">
          <Magnetic onClick={() => document.getElementById("work")?.scrollIntoView()} className="flex items-center gap-2 rounded-full bg-primary px-6 py-4 font-mono text-xs font-bold uppercase tracking-widest text-primary-foreground">
            Explore Work <ArrowDownRight className="h-4 w-4" />
          </Magnetic>
          <Magnetic onClick={onPlay} className="flex items-center gap-2 rounded-full border border-foreground px-6 py-4 font-mono text-xs font-bold uppercase tracking-widest transition-colors hover:border-primary hover:text-primary">
            Play Sandbox <Gamepad2 className="h-4 w-4" />
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
