import { useEffect, useRef, useState } from "react";

const N = 20;
type P = { x: number; y: number };

export function Snake({ onExit }: { onExit: (score: number) => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [over, setOver] = useState(false);
  const state = useRef({ snake: [{ x: 10, y: 10 }] as P[], dir: { x: 1, y: 0 }, next: { x: 1, y: 0 }, food: { x: 15, y: 10 }, score: 0 });

  const reset = () => {
    state.current = { snake: [{ x: 10, y: 10 }], dir: { x: 1, y: 0 }, next: { x: 1, y: 0 }, food: { x: 15, y: 10 }, score: 0 };
    setScore(0); setOver(false);
  };

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const m: Record<string, P> = { ArrowUp: { x: 0, y: -1 }, w: { x: 0, y: -1 }, ArrowDown: { x: 0, y: 1 }, s: { x: 0, y: 1 }, ArrowLeft: { x: -1, y: 0 }, a: { x: -1, y: 0 }, ArrowRight: { x: 1, y: 0 }, d: { x: 1, y: 0 } };
      const d = m[e.key];
      if (e.key === "Escape" || e.key === "q") { e.preventDefault(); onExit(state.current.score); return; }
      if (e.key === " " && over) { e.preventDefault(); reset(); return; }
      if (d) {
        e.preventDefault();
        const c = state.current.dir;
        if (d.x !== -c.x || d.y !== -c.y) state.current.next = d;
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [onExit, over]);

  useEffect(() => {
    if (over) return;
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const css = getComputedStyle(document.documentElement);
    const fg = css.getPropertyValue("--primary").trim();
    const mute = css.getPropertyValue("--border").trim();
    const id = setInterval(() => {
      const s = state.current;
      s.dir = s.next;
      const head = s.snake[0] ?? { x: 10, y: 10 };
      const h = { x: (head.x + s.dir.x + N) % N, y: (head.y + s.dir.y + N) % N };
      if (s.snake.some((p) => p.x === h.x && p.y === h.y)) { setOver(true); return; }
      s.snake.unshift(h);
      if (h.x === s.food.x && h.y === s.food.y) {
        s.score += 10; setScore(s.score);
        do { s.food = { x: Math.floor(Math.random() * N), y: Math.floor(Math.random() * N) }; } while (s.snake.some((p) => p.x === s.food.x && p.y === s.food.y));
      } else s.snake.pop();
      const c = cv.width / N;
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = mute;
      for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) ctx.fillRect(x * c + c / 2 - 1, y * c + c / 2 - 1, 2, 2);
      ctx.shadowBlur = 12; ctx.shadowColor = fg; ctx.fillStyle = fg;
      s.snake.forEach((p, i) => { ctx.globalAlpha = 1 - (i / s.snake.length) * 0.6; ctx.fillRect(p.x * c + 1, p.y * c + 1, c - 2, c - 2); });
      ctx.globalAlpha = 1;
      ctx.beginPath(); ctx.arc(s.food.x * c + c / 2, s.food.y * c + c / 2, c / 3, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;
    }, 95);
    return () => clearInterval(id);
  }, [over]);

  return (
    <div className="flex flex-col items-center gap-2 py-2">
      <div className="flex w-full max-w-[320px] justify-between text-[11px] uppercase tracking-widest text-muted-foreground">
        <span>Neon Snake</span><span>Score <span className="text-primary">{score}</span></span>
      </div>
      <div className="relative">
        <canvas ref={canvas} width={320} height={320} className="h-[260px] w-[260px] rounded-sm border border-primary/40 sm:h-[320px] sm:w-[320px]" />
        {over && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-background/85 text-center">
            <p className="font-display text-2xl font-extrabold text-primary">GAME OVER</p>
            <p className="text-xs">Score {score} — SPACE to retry · ESC to quit</p>
          </div>
        )}
      </div>
      <p className="text-[11px] text-muted-foreground">Arrows / WASD to move · ESC to quit</p>
    </div>
  );
}
