// 1. Create: the type, the default value, and a hook. No JSX here, so this file can be .ts.
import { createContext, useContext } from "react";

export type Theme = "light" | "dark";

export interface ThemeValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

// A useful default: components outside any provider still render (light, and setTheme does nothing)
export const ThemeContext = createContext<ThemeValue>({ theme: "light", setTheme: () => {} });
ThemeContext.displayName = "Theme"; // the name React DevTools shows

export const useTheme = () => useContext(ThemeContext);
