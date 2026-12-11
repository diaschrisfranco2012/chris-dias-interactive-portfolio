import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export const THEMES = [
  { id: "telemetry", label: "Telemetry" },
  { id: "cyber", label: "Cyber" },
  { id: "signal", label: "Signal" },
  { id: "editorial", label: "Editorial" },
] as const;
export type ThemeId = (typeof THEMES)[number]["id"];

type Ctx = { theme: ThemeId; setTheme: (t: ThemeId) => void; cycle: () => ThemeId };
const ThemeCtx = createContext<Ctx | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>("telemetry");
  useEffect(() => {
    const saved = localStorage.getItem("cd-theme");
    if (saved && THEMES.some((t) => t.id === saved)) setThemeState(saved as ThemeId);
  }, []);
  useEffect(() => {
    document.documentElement.dataset["theme"] = theme;
    localStorage.setItem("cd-theme", theme);
  }, [theme]);
  const cycle = useCallback(() => {
    const i = THEMES.findIndex((t) => t.id === theme);
    const next = THEMES[(i + 1) % THEMES.length]?.id ?? "telemetry";
    setThemeState(next);
    return next;
  }, [theme]);
  return <ThemeCtx.Provider value={{ theme, setTheme: setThemeState, cycle }}>{children}</ThemeCtx.Provider>;
}

export function useTheme() {
  const c = useContext(ThemeCtx);
  if (!c) throw new Error("useTheme outside ThemeProvider");
  return c;
}
