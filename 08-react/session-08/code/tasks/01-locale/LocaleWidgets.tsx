// Given: components that use the locale. Don't change this file.
import { PRODUCTS } from "../../src/data/products.ts";
import { countRender } from "../../src/perf/renderCount.ts";
import { useLocale } from "./LocaleContext.tsx";
import type { Locale } from "./messages.ts";

export function LanguageSwitch() {
  const { locale, setLocale, t } = useLocale();
  return (
    <label>
      {t("language")}{" "}
      <select value={locale} onChange={(e) => setLocale(e.target.value as Locale)}>
        <option value="en">English</option>
        <option value="ar">العربية</option>
      </select>
    </label>
  );
}

export function ProductLine({ id }: { id: string }) {
  countRender(`line:${id}`);
  const { t, formatPrice } = useLocale();
  const p = PRODUCTS.find((x) => x.id === id)!;
  return (
    <p>
      {p.name}: <span data-testid={`price-${id}`}>{formatPrice(p.price)}</span>{" "}
      <button type="button">{t("addToCart")}</button>
    </p>
  );
}

export function Banner() {
  const { t } = useLocale();
  return <p role="note">{t("freeDelivery")}</p>;
}
