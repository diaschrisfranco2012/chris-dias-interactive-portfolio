import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ThemeProvider } from "@/components/portfolio/theme";
import { Nav } from "@/components/portfolio/Nav";
import { Hud } from "@/components/portfolio/Hud";
import { Hero } from "@/components/portfolio/Hero";
import { Playground } from "@/components/portfolio/Playground";
import { Projects } from "@/components/portfolio/Projects";
import { Experience } from "@/components/portfolio/Experience";
import { Contact } from "@/components/portfolio/Contact";
import { TerminalModal } from "@/components/portfolio/TerminalModal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Chris Dias — Full-Stack, AI/ML & Cybersecurity Developer" },
      { name: "description", content: "Playable portfolio of Chris Franco Dias: edge AI, full-stack platforms, cybersecurity and 3D fabrication from Goa." },
      { property: "og:title", content: "Chris Dias — Developer Portfolio" },
      { property: "og:description", content: "Edge AI, full-stack, cybersecurity and 3D fabrication. Play the sandbox." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [term, setTerm] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setAutoPlay(false); setTerm((t) => !t); }
      else if ((e.key === "`" || e.key === "~") && !typing) { e.preventDefault(); setAutoPlay(false); setTerm((t) => !t); }
      else if (e.key === "Escape") setTerm(false);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  return (
    <ThemeProvider>
      <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
        <Nav />
        <main>
          <Hero onPlay={() => { setAutoPlay(true); setTerm(true); }} />
          <Playground />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Hud onTerminal={() => { setAutoPlay(false); setTerm(true); }} />
        <TerminalModal open={term} autoPlay={autoPlay} onClose={() => { setTerm(false); setAutoPlay(false); }} />
      </div>
    </ThemeProvider>
  );
}
