// Testing hooks with renderHook (Session 5): render a hook alone, then read result.current.
import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { latency, resetServer, slowQueries, stats } from "../../src/data/api.ts";
import { useDebouncedValue, useLocalStorage, useProductSearch, useToggle } from "./hooks.ts";

afterEach(() => {
  cleanup();
  localStorage.clear();
  resetServer();
});

describe("useToggle", () => {
  it("flips the value and keeps the same toggle function", () => {
    const { result } = renderHook(() => useToggle());
    const first = result.current[1];
    act(() => result.current[1]());
    expect(result.current[0]).toBe(true);
    expect(result.current[1]).toBe(first);
  });
});

describe("useLocalStorage", () => {
  it("starts from storage and saves changes", () => {
    localStorage.setItem("k", JSON.stringify(["lamp"]));
    const { result } = renderHook(() => useLocalStorage<string[]>("k", []));
    expect(result.current[0]).toEqual(["lamp"]);
    act(() => result.current[1]((ids) => [...ids, "hub"]));
    expect(JSON.parse(localStorage.getItem("k")!)).toEqual(["lamp", "hub"]);
  });
});

describe("useDebouncedValue", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("waits until the value stops changing", () => {
    const { result, rerender } = renderHook(({ v }) => useDebouncedValue(v, 300), { initialProps: { v: "l" } });
    rerender({ v: "la" });
    act(() => vi.advanceTimersByTime(299));
    expect(result.current).toBe("l");
    act(() => vi.advanceTimersByTime(1));
    expect(result.current).toBe("la");
  });
});

describe("useProductSearch", () => {
  it("cancels the old request when the query changes", async () => {
    latency.ms = 20;
    slowQueries["l"] = 200;
    const { result, rerender } = renderHook(({ q }) => useProductSearch(q), { initialProps: { q: "l" } });
    rerender({ q: "lamp" });
    await waitFor(() => expect(result.current.status).toBe("success"));
    expect(result.current.products.map((p) => p.id)).toEqual(["lamp"]);
    expect(stats.aborted).toBe(1);
  });
});
