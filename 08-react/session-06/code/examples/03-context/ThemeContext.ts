// A context: a value that any component inside the provider can read, without passing props through every level.
import { createContext, useContext } from "react";

export type Theme = "light" | "dark";

export interface ThemeValue {
  theme: Theme;
  toggle: () => void;
}

// The default is what components get when there is NO provider above them
export const ThemeContext = createContext<ThemeValue>({ theme: "light", toggle: () => {} });

/** A custom hook around the context: one import for components, and one place to change it. */
export function useTheme() {
  return useContext(ThemeContext);
}
