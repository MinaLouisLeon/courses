import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Component } from "react";
import { Countdown, ErrorBoundary } from "./classes.jsx";

afterEach(cleanup);
const timer = () => screen.getByRole("timer").textContent;

describe("Countdown", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("is a class component", () => {
    expect(Countdown.prototype).toBeInstanceOf(Component);
  });
  it("shows mm:ss and counts down every second", () => {
    render(<Countdown seconds={65} />);
    expect(timer()).toBe("Offer ends in 01:05");
    act(() => vi.advanceTimersByTime(1000));
    expect(timer()).toBe("Offer ends in 01:04");
    act(() => vi.advanceTimersByTime(4000));
    expect(timer()).toBe("Offer ends in 01:00");
  });
  it("ends at zero and calls onFinish once", () => {
    const onFinish = vi.fn();
    render(<Countdown seconds={3} onFinish={onFinish} />);
    act(() => vi.advanceTimersByTime(3000));
    expect(timer()).toBe("Offer ended");
    act(() => vi.advanceTimersByTime(5000));
    expect(onFinish).toHaveBeenCalledTimes(1);
  });
  it("restarts when the seconds prop changes", () => {
    const { rerender } = render(<Countdown seconds={10} />);
    act(() => vi.advanceTimersByTime(4000));
    expect(timer()).toBe("Offer ends in 00:06");
    rerender(<Countdown seconds={120} />);
    expect(timer()).toBe("Offer ends in 02:00");
    act(() => vi.advanceTimersByTime(1000));
    expect(timer()).toBe("Offer ends in 01:59");
  });
  it("clears its interval when unmounted", () => {
    const { unmount } = render(<Countdown seconds={30} />);
    expect(vi.getTimerCount()).toBe(1);
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});

function Bomb({ explode }) {
  if (explode) throw new Error("Boom");
  return <p>All good</p>;
}

describe("ErrorBoundary", () => {
  beforeEach(() => vi.spyOn(console, "error").mockImplementation(() => {})); // React logs caught errors
  afterEach(() => vi.restoreAllMocks());

  it("renders its children when nothing goes wrong", () => {
    render(<ErrorBoundary><Bomb explode={false} /></ErrorBoundary>);
    expect(screen.getByText("All good")).toBeTruthy();
  });
  it("shows the default fallback, reports the error, and tries again", () => {
    const onError = vi.fn();
    let explode = true;
    function Flaky() {
      return <Bomb explode={explode} />;
    }
    render(<ErrorBoundary onError={onError}><Flaky /></ErrorBoundary>);
    expect(screen.getByRole("alert").textContent).toContain("Something went wrong.");
    expect(onError).toHaveBeenCalledTimes(1);
    expect(onError.mock.calls[0][0].message).toBe("Boom");
    explode = false;
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(screen.getByText("All good")).toBeTruthy();
  });
  it("uses a custom fallback", () => {
    render(<ErrorBoundary fallback={<p>We couldn't show this product.</p>}><Bomb explode /></ErrorBoundary>);
    expect(screen.getByText("We couldn't show this product.")).toBeTruthy();
    expect(screen.queryByRole("alert")).toBeNull();
  });
});
