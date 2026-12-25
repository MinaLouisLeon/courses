// Colour mode (milestone 5's Light/Dark/Auto menu, as a hook). The choice is saved; "auto" follows the device,
// including when the device switches while the page is open. index.html applies the saved mode before React starts.
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { resolveTheme, isThemeChoice, type ThemeChoice } from "../../lib/theme.ts";
import { THEME_KEY, readStored, writeStored } from "../../lib/storage.ts";

const query = () => window.matchMedia?.("(prefers-color-scheme: dark)");

function subscribe(onChange: () => void) {
  const media = query();
  media?.addEventListener("change", onChange);
  return () => media?.removeEventListener("change", onChange);
}
const prefersDark = () => query()?.matches ?? false;

export function useColorMode() {
  const [choice, setChoice] = useState<ThemeChoice>(() => {
    const saved = readStored(THEME_KEY);
    return isThemeChoice(saved) ? saved : "auto";
  });
  const systemDark = useSyncExternalStore(subscribe, prefersDark, () => false);
  const theme = resolveTheme(choice, systemDark);

  useEffect(() => {
    document.documentElement.dataset.bsTheme = theme; // Bootstrap reads data-bs-theme
  }, [theme]);

  const choose = useCallback((next: ThemeChoice) => {
    setChoice(next);
    writeStored(THEME_KEY, next);
  }, []);

  return { choice, theme, choose };
}
