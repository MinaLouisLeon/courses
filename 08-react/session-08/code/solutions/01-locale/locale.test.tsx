import { memo } from "react";
import { cleanup, fireEvent, render, renderHook, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { renderCounts, resetRenderCounts } from "../../src/perf/renderCount.ts";
import { LocaleProvider, useLocale } from "./LocaleContext.tsx";
import { Banner, LanguageSwitch, ProductLine } from "./LocaleWidgets.tsx";

afterEach(cleanup);

const egp = (locale: string, n: number) =>
  new Intl.NumberFormat(locale, { style: "currency", currency: "EGP", maximumFractionDigits: 0 }).format(n);

function Page({ initial }: { initial?: "en" | "ar" }) {
  return (
    <LocaleProvider initial={initial}>
      <LanguageSwitch />
      <Banner />
      <ProductLine id="lamp" />
    </LocaleProvider>
  );
}

describe("LocaleProvider", () => {
  it("translates and formats prices in English by default", () => {
    render(<Page />);
    expect(screen.getByRole("button", { name: "Add to cart" })).toBeTruthy();
    expect(screen.getByRole("note").textContent).toBe("Free delivery from 1,000 EGP");
    expect(screen.getByTestId("price-lamp").textContent).toBe(egp("en-EG", 650));
  });

  it("switches to Arabic: text, prices, and a right-to-left lang=ar wrapper", () => {
    const { container } = render(<Page />);
    fireEvent.change(screen.getByLabelText("Language"), { target: { value: "ar" } });
    expect(screen.getByRole("button", { name: "أضف إلى السلة" })).toBeTruthy();
    expect(screen.getByTestId("price-lamp").textContent).toBe(egp("ar-EG", 650));
    const wrapper = container.firstElementChild!;
    expect(wrapper.getAttribute("dir")).toBe("rtl");
    expect(wrapper.getAttribute("lang")).toBe("ar");
  });

  it("starts from the initial locale, and a nested provider overrides it for its subtree", () => {
    render(
      <LocaleProvider>
        <Banner />
        <LocaleProvider initial="ar">
          <Banner />
        </LocaleProvider>
      </LocaleProvider>,
    );
    expect(screen.getAllByRole("note").map((n) => n.textContent)).toEqual([
      "Free delivery from 1,000 EGP",
      "توصيل مجاني من 1000 جنيه",
    ]);
  });

  it("gives consumers a stable value: re-rendering the provider alone doesn't re-render them", () => {
    const Stable = memo(function Stable() {
      return <ProductLine id="hub" />;
    });
    function Parent({ n }: { n: number }) {
      return (
        <div data-n={n}>
          <LocaleProvider>
            <Stable />
          </LocaleProvider>
        </div>
      );
    }
    const { rerender } = render(<Parent n={1} />);
    resetRenderCounts();
    rerender(<Parent n={2} />); // LocaleProvider re-renders; Stable is skipped; ProductLine only re-renders if the value changed
    expect(renderCounts["line:hub"]).toBeUndefined();
  });

  it("throws a clear error outside a provider", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => renderHook(() => useLocale())).toThrow("useLocale must be used inside <LocaleProvider>");
    vi.restoreAllMocks();
  });
});
