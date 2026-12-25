// Task 01 solution.
import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { MESSAGES, type Locale, type MessageKey } from "./messages.ts";

export interface LocaleValue {
  locale: Locale;
  dir: "ltr" | "rtl";
  setLocale: (locale: Locale) => void;
  t: (key: MessageKey) => string;
  formatPrice: (amount: number) => string;
}

export const LocaleContext = createContext<LocaleValue | null>(null);

export function LocaleProvider({ initial = "en", children }: { initial?: Locale; children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(initial);
  const value = useMemo<LocaleValue>(() => {
    const money = new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-EG", { style: "currency", currency: "EGP", maximumFractionDigits: 0 });
    return {
      locale,
      dir: locale === "ar" ? "rtl" : "ltr",
      setLocale,
      t: (key) => MESSAGES[locale][key],
      formatPrice: (amount) => money.format(amount),
    };
  }, [locale]);
  return (
    <LocaleContext value={value}>
      <div lang={locale} dir={value.dir}>{children}</div>
    </LocaleContext>
  );
}

export function useLocale(): LocaleValue {
  const value = useContext(LocaleContext);
  if (!value) throw new Error("useLocale must be used inside <LocaleProvider>");
  return value;
}
