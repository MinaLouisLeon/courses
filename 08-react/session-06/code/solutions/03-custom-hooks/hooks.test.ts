import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { failures, latency, resetServer, slowQueries, stats } from "../../src/data/api.ts";
import { useDebouncedValue, useLocalStorage, useProductSearch } from "./hooks.ts";

afterEach(() => {
  cleanup();
  localStorage.clear();
  resetServer();
});

describe("useLocalStorage", () => {
  it("uses the initial value, and saves every change as JSON", () => {
    const { result } = renderHook(() => useLocalStorage("wish", ["lamp"]));
    expect(result.current[0]).toEqual(["lamp"]);
    act(() => result.current[1]((ids) => [...ids, "hub"]));
    expect(result.current[0]).toEqual(["lamp", "hub"]);
    expect(localStorage.getItem("wish")).toBe(JSON.stringify(["lamp", "hub"]));
  });

  it("starts from storage, and reads it only on the first render", () => {
    localStorage.setItem("city", JSON.stringify("Giza"));
    const read = vi.spyOn(Storage.prototype, "getItem");
    const { result, rerender } = renderHook(() => useLocalStorage("city", "Cairo"));
    rerender();
    rerender();
    expect(result.current[0]).toBe("Giza");
    expect(read).toHaveBeenCalledTimes(1);
    read.mockRestore();
  });

  it("falls back to the initial value when storage holds broken JSON", () => {
    localStorage.setItem("broken", "{not json");
    const { result } = renderHook(() => useLocalStorage("broken", 0));
    expect(result.current[0]).toBe(0);
  });
});

describe("useDebouncedValue", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("only changes after the value stays the same for ms", () => {
    const { result, rerender } = renderHook(({ v }) => useDebouncedValue(v, 300), { initialProps: { v: "h" } });
    rerender({ v: "hu" });
    act(() => vi.advanceTimersByTime(200));
    rerender({ v: "hub" });
    act(() => vi.advanceTimersByTime(299));
    expect(result.current).toBe("h");
    act(() => vi.advanceTimersByTime(1));
    expect(result.current).toBe("hub");
  });
});

describe("useProductSearch", () => {
  beforeEach(() => {
    latency.ms = 10;
  });

  it("is idle for a blank query, without a request", () => {
    const { result } = renderHook(() => useProductSearch("   "));
    expect(result.current).toEqual({ status: "idle", products: [] });
    expect(stats.search).toBe(0);
  });

  it("loads, then shows the results", async () => {
    const { result } = renderHook(() => useProductSearch("usb"));
    expect(result.current.status).toBe("loading");
    await waitFor(() => expect(result.current.status).toBe("success"));
    expect(result.current.products.map((p) => p.id)).toEqual(["hub"]);
  });

  it("reports an error with its message", async () => {
    failures.next = true;
    const { result } = renderHook(() => useProductSearch("lamp"));
    await waitFor(() => expect(result.current).toEqual({ status: "error", products: [], error: "Server unavailable" }));
  });

  it("cancels the old request when the query changes, so a late answer never wins", async () => {
    slowQueries["k"] = 80;
    const { result, rerender } = renderHook(({ q }) => useProductSearch(q), { initialProps: { q: "k" } });
    rerender({ q: "keyboard" });
    await waitFor(() => expect(result.current.status).toBe("success"));
    await new Promise((r) => setTimeout(r, 120)); // longer than "k" takes
    expect(result.current.products.map((p) => p.id)).toEqual(["keyboard"]);
    expect(stats.aborted).toBe(1);
  });

  it("cancels the request when the component unmounts", () => {
    const { unmount } = renderHook(() => useProductSearch("lamp"));
    unmount();
    expect(stats.aborted).toBe(1);
  });
});
