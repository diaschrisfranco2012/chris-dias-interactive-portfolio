import { AnimatePresence, motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import { Check, Copy, Github, Linkedin, Send } from "lucide-react";
import { toast } from "sonner";
import { profile } from "@/data/portfolioData";
import { Magnetic } from "./Magnetic";

function Confetti() {
  return (
    <span className="pointer-events-none absolute left-1/2 top-1/2">
      {Array.from({ length: 18 }, (_, i) => {
        const a = (i / 18) * Math.PI * 2;
        const d = 60 + (i % 3) * 30;
        return (
          <motion.span key={i} initial={{ x: 0, y: 0, opacity: 1, scale: 1 }} animate={{ x: Math.cos(a) * d, y: Math.sin(a) * d, opacity: 0, scale: 0.4, rotate: 180 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`absolute h-2 w-2 ${i % 2 ? "rounded-full bg-primary" : "bg-foreground"}`} />
        );
      })}
    </span>
  );
}

export function Contact() {
  const [burst, setBurst] = useState(0);
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); } catch { /* clipboard blocked */ }
    setCopied(true); setBurst((b) => b + 1);
    toast.success("Email copied to clipboard", { description: profile.email });
    setTimeout(() => setCopied(false), 2000);
  };
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? ""), msg = String(f.get("message") ?? "");
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Hello from ${name}`)}&body=${encodeURIComponent(msg)}`;
    toast("Opening your email app…");
  };
  return (
    <section id="contact" data-code="04" className="px-4 pb-32 pt-24 sm:px-6">
      <p className="font-mono text-[11px] uppercase tracking-widest text-primary">SEC // 04 — Contact</p>
      <h2 className="group mt-4 cursor-default font-display text-[13vw] font-extrabold uppercase leading-[0.85] tracking-[-0.04em]">
        <span className="block transition-all duration-500 group-hover:translate-x-[4vw] group-hover:italic">Let's build</span>
        <span className="text-outline block transition-all duration-500 group-hover:text-primary">something</span>
      </h2>

      <div className="mt-16 grid gap-12 md:grid-cols-2">
        <div className="space-y-6">
          <div className="relative inline-block">
            <Magnetic onClick={copy} strength={0.2} className="flex items-center gap-3 rounded-full border border-foreground px-6 py-4 font-mono text-sm transition-colors hover:border-primary hover:text-primary">
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />} {profile.email}
            </Magnetic>
            <AnimatePresence>{burst > 0 && <Confetti key={burst} />}</AnimatePresence>
          </div>
          <div className="flex gap-3">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-full border border-border p-4 transition-colors hover:border-primary hover:text-primary"><Github className="h-5 w-5" /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full border border-border p-4 transition-colors hover:border-primary hover:text-primary"><Linkedin className="h-5 w-5" /></a>
          </div>
          <p className="max-w-sm text-muted-foreground">Open to internships, freelance builds, hackathon collabs and anything that blends code with the physical world.</p>
        </div>
        <form onSubmit={submit} className="space-y-5">
          {[["name", "Your name"], ["email", "Your email"]].map(([n, l]) => (
            <label key={n} className="block">
              <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">{l}</span>
              <input name={n} type={n === "email" ? "email" : "text"} required className="mt-1 w-full border-b border-input bg-transparent py-3 text-lg outline-hidden transition-colors focus:border-primary" />
            </label>
          ))}
          <label className="block">
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Message</span>
            <textarea name="message" required rows={3} className="mt-1 w-full resize-none border-b border-input bg-transparent py-3 text-lg outline-hidden transition-colors focus:border-primary" />
          </label>
          <button type="submit" className="flex items-center gap-2 rounded-full bg-primary px-6 py-4 font-mono text-xs font-bold uppercase tracking-widest text-primary-foreground transition-transform hover:scale-105">
            Send Message <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
      <footer className="mt-24 flex flex-wrap justify-between gap-4 border-t border-border pt-6 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
        <span>© 2026 {profile.name}</span>
        <span>Built in Goa // Press ~ for terminal</span>
      </footer>
    </section>
  );
}
