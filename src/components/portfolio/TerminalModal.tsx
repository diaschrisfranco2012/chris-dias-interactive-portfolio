import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { profile, projects, skills } from "@/data/portfolioData";
import { THEMES, useTheme, type ThemeId } from "./theme";
import { Snake } from "./Snake";

type Line = { id: number; node: ReactNode };
let uid = 0;

const HELP = [
  ["help", "list commands"], ["whoami", "about Chris"], ["projects", "selected work"], ["skills", "tech arsenal"],
  ["contact", "get in touch"], ["theme [name]", "cycle or set theme"], ["play", "launch Neon Snake"], ["clear", "clear screen"], ["exit", "close terminal"],
];

export function TerminalModal({ open, onClose, autoPlay }: { open: boolean; onClose: () => void; autoPlay: boolean }) {
  const { cycle, setTheme } = useTheme();
  const [lines, setLines] = useState<Line[]>([]);
  const [input, setInput] = useState("");
  const [playing, setPlaying] = useState(false);
  const [hist, setHist] = useState<string[]>([]);
  const [hi, setHi] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const end = useRef<HTMLDivElement>(null);

  const push = (node: ReactNode) => setLines((l) => [...l, { id: uid++, node }]);

  useEffect(() => {
    if (lines.length === 0) push(<span className="text-muted-foreground">chris-os v2.6 — type <span className="text-primary">help</span> to begin.</span>);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => { if (open && autoPlay) setPlaying(true); }, [open, autoPlay]);
  useEffect(() => { if (open && !playing) setTimeout(() => inputRef.current?.focus(), 50); }, [open, playing]);
  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [lines, playing]);

  const run = (raw: string) => {
    const [cmd = "", arg] = raw.trim().toLowerCase().split(/\s+/);
    push(<span><span className="text-primary">guest@chris</span>:~$ {raw}</span>);
    if (raw.trim()) setHist((h) => [raw, ...h]);
    switch (cmd) {
      case "": break;
      case "help":
        push(<div className="grid grid-cols-[140px_1fr] gap-x-4">{HELP.flatMap(([c, d]) => [<span key={`c${c}`} className="text-primary">{c}</span>, <span key={`d${c}`} className="text-muted-foreground">{d}</span>])}</div>);
        break;
      case "whoami":
        push(<span>{profile.name} — {profile.roles.join(" / ")}. Based in {profile.location}. {profile.intro}</span>); break;
      case "projects":
        push(<div>{projects.map((p) => <div key={p.id}><span className="text-primary">{p.code}</span> {p.title} <span className="text-muted-foreground">— {p.tagline}</span></div>)}</div>); break;
      case "skills":
        push(<span>{skills.map((s) => `[${s}]`).join(" ")}</span>); break;
      case "contact":
        push(<div>email: <a className="text-primary underline" href={`mailto:${profile.email}`}>{profile.email}</a><br />github: <a className="text-primary underline" href={profile.github} target="_blank" rel="noreferrer">{profile.github}</a><br />linkedin: <a className="text-primary underline" href={profile.linkedin} target="_blank" rel="noreferrer">{profile.linkedin}</a></div>); break;
      case "theme": {
        const match = THEMES.find((t) => t.id === arg);
        if (arg && !match) { push(<span className="text-destructive">unknown theme. try: {THEMES.map((t) => t.id).join(", ")}</span>); break; }
        const next: ThemeId = match ? match.id : cycle();
        if (match) setTheme(match.id);
        push(<span>theme → <span className="text-primary">{next}</span></span>); break;
      }
      case "play": push(<span className="text-muted-foreground">launching neon snake…</span>); setPlaying(true); break;
      case "clear": setLines([]); break;
      case "exit": onClose(); break;
      case "sudo": push(<span className="text-destructive">nice try. this incident will be reported.</span>); break;
      default: push(<span className="text-destructive">command not found: {cmd}. type help.</span>);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-50 flex items-end justify-center bg-background/60 p-2 backdrop-blur-sm sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div role="dialog" aria-label="Developer terminal" onClick={(e) => e.stopPropagation()}
            initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "spring", stiffness: 260, damping: 30 }}
            className="flex h-[70vh] w-full max-w-3xl flex-col overflow-hidden rounded-md border border-primary/40 bg-card font-mono text-sm shadow-2xl">
            <div className="flex items-center justify-between border-b border-border px-4 py-2 text-[11px] uppercase tracking-widest text-muted-foreground">
              <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-primary" /> guest@chris — zsh</span>
              <button onClick={onClose} aria-label="Close terminal" className="hover:text-primary"><X className="h-4 w-4" /></button>
            </div>
            <div className="flex-1 space-y-1.5 overflow-y-auto p-4" onClick={() => inputRef.current?.focus()}>
              {lines.map((l) => <div key={l.id} className="break-words leading-relaxed">{l.node}</div>)}
              {playing ? (
                <Snake onExit={(s) => { setPlaying(false); push(<span>game over — final score <span className="text-primary">{s}</span></span>); }} />
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); run(input); setInput(""); setHi(-1); }} className="flex gap-2">
                  <span className="text-primary">guest@chris:~$</span>
                  <input ref={inputRef} value={input} aria-label="Terminal input" autoComplete="off" spellCheck={false}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowUp") { e.preventDefault(); const n = Math.min(hi + 1, hist.length - 1); setHi(n); setInput(hist[n] ?? ""); }
                      if (e.key === "ArrowDown") { e.preventDefault(); const n = Math.max(hi - 1, -1); setHi(n); setInput(n < 0 ? "" : hist[n] ?? ""); }
                    }}
                    className="flex-1 bg-transparent caret-primary outline-hidden" />
                </form>
              )}
              <div ref={end} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
