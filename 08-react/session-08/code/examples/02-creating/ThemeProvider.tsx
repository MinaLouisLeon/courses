// 2. Provide: a component that owns the state and puts a stable value into the context.
import { useMemo, useState, type ReactNode } from "react";
import { ThemeContext, type Theme } from "./ThemeContext.ts";

export function ThemeProvider({ initial = "light", children }: { initial?: Theme; children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(initial);
  const value = useMemo(() => ({ theme, setTheme }), [theme]); // a new object only when theme changes
  return (
    <ThemeContext value={value}>
      <div className={theme === "dark" ? "dark box" : "box"}>{children}</div>
    </ThemeContext>
  );
}
