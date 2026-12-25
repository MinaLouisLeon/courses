import { act, cleanup, fireEvent, render, renderHook, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { countRender, renderCounts, resetRenderCounts } from "../../src/perf/renderCount.ts";
import { MAX_TOASTS, TOAST_MS, ToastProvider, toastReducer, useToast } from "./toasts.tsx";

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

function AddButton({ name, onUndo }: { name: string; onUndo?: () => void }) {
  countRender(`btn:${name}`);
  const { show } = useToast();
  return (
    <button type="button" onClick={() => show(`${name} added to your cart.`, onUndo && { label: "Undo", onClick: onUndo })}>
      Add {name}
    </button>
  );
}

const region = () => screen.getByRole("status", { name: "Notifications" });
const messages = () => within(region()).queryAllByRole("listitem").map((li) => li.firstChild?.textContent);
const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));

describe("toastReducer", () => {
  it("adds newest last, keeps at most MAX_TOASTS, and dismisses by id", () => {
    let s = Object.freeze([]) as never[] as ReturnType<typeof toastReducer>;
    for (let id = 1; id <= 4; id++) s = toastReducer(Object.freeze(s) as typeof s, { type: "shown", toast: { id, message: `m${id}` } });
    expect(MAX_TOASTS).toBe(3);
    expect(s.map((t) => t.id)).toEqual([2, 3, 4]);
    expect(toastReducer(Object.freeze(s) as typeof s, { type: "dismissed", id: 3 }).map((t) => t.id)).toEqual([2, 4]);
  });
});

describe("ToastProvider", () => {
  it("shows toasts in a status region after the page", () => {
    render(<ToastProvider><AddButton name="Lamp" /></ToastProvider>);
    click("Add Lamp");
    expect(messages()).toEqual(["Lamp added to your cart."]);
  });

  it("dismisses each toast after TOAST_MS, on its own timer", () => {
    render(<ToastProvider><AddButton name="Lamp" /><AddButton name="Hub" /></ToastProvider>);
    click("Add Lamp");
    act(() => vi.advanceTimersByTime(1000));
    click("Add Hub");
    act(() => vi.advanceTimersByTime(TOAST_MS - 1000));
    expect(messages()).toEqual(["Hub added to your cart."]);
    act(() => vi.advanceTimersByTime(1000));
    expect(messages()).toEqual([]);
  });

  it("keeps at most three, dropping the oldest", () => {
    render(<ToastProvider><AddButton name="Lamp" /></ToastProvider>);
    for (let i = 0; i < 5; i++) click("Add Lamp");
    expect(messages()).toHaveLength(3);
  });

  it("runs the action and closes the toast; the × button closes it too", () => {
    const undo = vi.fn();
    render(<ToastProvider><AddButton name="Lamp" onUndo={undo} /><AddButton name="Hub" /></ToastProvider>);
    click("Add Lamp");
    click("Add Hub");
    click("Undo");
    expect(undo).toHaveBeenCalledTimes(1);
    expect(messages()).toEqual(["Hub added to your cart."]);
    click("Dismiss");
    expect(messages()).toEqual([]);
  });

  it("doesn't re-render components that only call show()", () => {
    render(<ToastProvider><AddButton name="Lamp" /><AddButton name="Hub" /></ToastProvider>);
    resetRenderCounts();
    click("Add Lamp");
    act(() => vi.advanceTimersByTime(TOAST_MS));
    expect(renderCounts["btn:Lamp"]).toBeUndefined();
    expect(renderCounts["btn:Hub"]).toBeUndefined();
  });

  it("throws a clear error outside a provider", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => renderHook(() => useToast())).toThrow("useToast must be used inside <ToastProvider>");
    vi.restoreAllMocks();
  });
});
