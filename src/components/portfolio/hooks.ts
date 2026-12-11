import { useEffect, useRef, useState } from "react";

export function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(hover: hover) and (pointer: fine)");
    setFine(m.matches);
    const on = () => setFine(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return fine;
}

const GLYPHS = "!<>-_\\/[]{}—=+*^?#01";
export function useScramble(text: string) {
  const [out, setOut] = useState(text);
  const raf = useRef(0);
  const run = () => {
    cancelAnimationFrame(raf.current);
    let frame = 0;
    const total = 24;
    const tick = () => {
      frame++;
      const p = frame / total;
      setOut(
        text
          .split("")
          .map((ch, i) => (ch === " " || i / text.length < p ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)] ?? ch))
          .join(""),
      );
      if (frame < total) raf.current = requestAnimationFrame(tick);
      else setOut(text);
    };
    raf.current = requestAnimationFrame(tick);
  };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  return { out, run };
}
