// The provider: owns the state and puts it into the context for everything inside it.
import { useMemo, useState, type ReactNode } from "react";
import { ThemeContext, type Theme } from "./ThemeContext.ts";

export function ThemeProvider({ children, initial = "light" }: { children: ReactNode; initial?: Theme }) {
  const [theme, setTheme] = useState<Theme>(initial);
  // A new object on every render would re-render every consumer; useMemo keeps it while theme is the same
  const value = useMemo(() => ({ theme, toggle: () => setTheme((t) => (t === "light" ? "dark" : "light")) }), [theme]);
  return <ThemeContext value={value}>{children}</ThemeContext>; // React 19: the context itself is the provider
}
