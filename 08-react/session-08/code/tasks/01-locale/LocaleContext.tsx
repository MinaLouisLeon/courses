// Task 01: ShopLite in English and Arabic, with a locale context. See README.md.
import { createContext, type ReactNode } from "react";
import { type Locale, type MessageKey } from "./messages.ts";

export interface LocaleValue {
  locale: Locale;
  dir: "ltr" | "rtl";
  setLocale: (locale: Locale) => void;
  t: (key: MessageKey) => string;
  formatPrice: (amount: number) => string;
}

export const LocaleContext = createContext<LocaleValue | null>(null);

export function LocaleProvider({ initial = "en", children }: { initial?: Locale; children: ReactNode }) {
  void initial; // TODO
  return <>{children}</>;
}

export function useLocale(): LocaleValue {
  // TODO
  return { locale: "en", dir: "ltr", setLocale() {}, t: (key) => key, formatPrice: (n) => String(n) };
}
