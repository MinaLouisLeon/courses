// Colour modes (milestone 5): light, dark, or "auto" (follow the device). Bootstrap reads data-bs-theme on <html>.
// The <head> of every page has a tiny copy of resolveTheme, so the right colours are there before the first paint.
export const THEME_CHOICES = ["light", "dark", "auto"] as const;
export type ThemeChoice = (typeof THEME_CHOICES)[number];
export type Theme = "light" | "dark";

export const isThemeChoice = (value: unknown): value is ThemeChoice =>
  typeof value === "string" && (THEME_CHOICES as readonly string[]).includes(value);

/** The theme to show: the saved choice, or the device setting for "auto" (and for anything invalid). */
export function resolveTheme(saved: string | null, systemPrefersDark: boolean): Theme {
  const choice = isThemeChoice(saved) ? saved : "auto";
  if (choice === "auto") return systemPrefersDark ? "dark" : "light";
  return choice;
}
