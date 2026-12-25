import { StrictMode } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { QuantityPicker } from "./QuantityPicker.tsx";
import { Stopwatch } from "./Stopwatch.tsx";

afterEach(cleanup);

describe("Stopwatch", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());
  const elapsed = () => screen.getByRole("timer", { name: "Elapsed time" }).textContent;
  const pass = (ms: number) => act(() => vi.advanceTimersByTime(ms));

  it("counts seconds while running, and stops", () => {
    render(<Stopwatch />);
    expect(elapsed()).toBe("0 s");
    fireEvent.click(screen.getByRole("button", { name: "Start" }));
    pass(3000);
    expect(elapsed()).toBe("3 s");
    fireEvent.click(screen.getByRole("button", { name: "Stop" }));
    pass(5000);
    expect(elapsed()).toBe("3 s");
    expect(vi.getTimerCount()).toBe(0);
  });

  it("goes back to 0 and stops on Reset", () => {
    render(<Stopwatch />);
    fireEvent.click(screen.getByRole("button", { name: "Start" }));
    pass(2000);
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(elapsed()).toBe("0 s");
    pass(2000);
    expect(elapsed()).toBe("0 s");
    expect(screen.getByRole("button", { name: "Start" })).toBeTruthy();
  });

  it("keeps the right speed in StrictMode (the cleanup works)", () => {
    render(<StrictMode><Stopwatch /></StrictMode>);
    fireEvent.click(screen.getByRole("button", { name: "Start" }));
    pass(2000);
    expect(elapsed()).toBe("2 s");
  });

  it("clears the interval when it unmounts", () => {
    const { unmount } = render(<Stopwatch />);
    fireEvent.click(screen.getByRole("button", { name: "Start" }));
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});

describe("QuantityPicker", () => {
  const qty = () => screen.getByRole("status", { name: "Quantity" }).textContent;

  it("adds exactly 5 with +5", () => {
    render(<QuantityPicker productName="Arc LED desk lamp" max={8} />);
    fireEvent.click(screen.getByRole("button", { name: "+5" }));
    expect(qty()).toBe("6");
  });

  it("never goes above max", () => {
    render(<QuantityPicker productName="Arc LED desk lamp" max={8} />);
    fireEvent.click(screen.getByRole("button", { name: "+5" }));
    fireEvent.click(screen.getByRole("button", { name: "+5" }));
    expect(qty()).toBe("8");
    fireEvent.click(screen.getByRole("button", { name: "+1" }));
    expect(qty()).toBe("8");
  });

  it("keeps the tab title in sync and restores it", () => {
    document.title = "ShopLite";
    const { unmount } = render(<QuantityPicker productName="Arc LED desk lamp" max={8} />);
    expect(document.title).toBe("Arc LED desk lamp × 1 · ShopLite");
    fireEvent.click(screen.getByRole("button", { name: "+1" }));
    expect(document.title).toBe("Arc LED desk lamp × 2 · ShopLite");
    unmount();
    expect(document.title).toBe("ShopLite");
  });
});
