import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Terminal } from "lucide-react";
import { profile, sections } from "@/data/portfolioData";

export function Hud({ onTerminal }: { onTerminal: () => void }) {
  const [time, setTime] = useState("--:--:--");
  const [pct, setPct] = useState(0);
  const [sec, setSec] = useState("00");
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: profile.timezone, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
    const t = () => setTime(fmt.format(new Date()));
    t();
    const id = setInterval(t, 1000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => scrollYProgress.on("change", (v) => setPct(Math.round(v * 100))), [scrollYProgress]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setSec((e.target as HTMLElement).dataset["code"] ?? "00"); }),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    sections.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/80 font-mono text-[10px] uppercase tracking-widest text-muted-foreground backdrop-blur-md sm:text-[11px]">
      <motion.div style={{ scaleX: bar }} className="absolute inset-x-0 top-0 h-px origin-left bg-primary" />
      <div className="flex items-center justify-between gap-3 px-4 py-2 sm:px-6">
        <span className="hidden sm:inline">GOA // IST <span className="text-foreground">{time}</span></span>
        <span className="sm:hidden text-foreground">{time}</span>
        <span>SCROLL <span className="text-foreground tabular-nums">{String(pct).padStart(2, "0")}%</span></span>
        <span>SEC // <span className="text-primary">{sec}</span></span>
        <span className="hidden md:inline">{profile.coords}</span>
        <button onClick={onTerminal} className="flex items-center gap-1.5 rounded-sm border border-border px-2 py-1 text-foreground transition-colors hover:border-primary hover:text-primary">
          <Terminal className="h-3 w-3" /> <span className="hidden sm:inline">Open Terminal</span> (~)
        </button>
      </div>
    </div>
  );
}
