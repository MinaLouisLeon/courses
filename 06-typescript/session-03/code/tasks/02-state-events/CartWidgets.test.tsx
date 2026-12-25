import { afterEach, describe, expect, it } from "vitest";
import { useState } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { cartReducer, CouponForm, QtyStepper } from "./CartWidgets.tsx";

afterEach(cleanup);

describe("cartReducer", () => {
  it("handles every action", () => {
    let state = cartReducer([], { type: "add", id: "lamp" });
    state = cartReducer(state, { type: "add", id: "lamp" });
    expect(state).toEqual([{ id: "lamp", qty: 2 }]);
    state = cartReducer(state, { type: "setQty", id: "lamp", qty: 9 });
    expect(state).toEqual([{ id: "lamp", qty: 5 }]);
    state = cartReducer([...state, { id: "mouse", qty: 1 }], { type: "remove", id: "lamp" });
    expect(state).toEqual([{ id: "mouse", qty: 1 }]);
    expect(cartReducer(state, { type: "setQty", id: "mouse", qty: 0 })).toEqual([]);
    expect(cartReducer(state, { type: "clear" })).toEqual([]);
  });
});

describe("CouponForm", () => {
  it("applies a valid code", () => {
    render(<CouponForm onApply={(code) => code === "WELCOME10"} />);
    fireEvent.change(screen.getByLabelText("Coupon code"), { target: { value: " welcome10 " } });
    fireEvent.click(screen.getByRole("button", { name: "Apply" }));
    expect(screen.getByRole("status").textContent).toBe("Coupon applied.");
  });
  it("rejects an invalid code and focuses the input", () => {
    render(<CouponForm onApply={() => false} />);
    const input = screen.getByLabelText("Coupon code");
    fireEvent.change(input, { target: { value: "nope" } });
    fireEvent.submit(input.closest("form")!);
    expect(screen.getByRole("status").textContent).toBe("That code isn't valid.");
    expect(document.activeElement).toBe(input);
    expect(input.getAttribute("aria-invalid")).toBe("true");
  });
});

describe("QtyStepper", () => {
  function Harness({ max }: { max?: number }) {
    const [qty, setQty] = useState(1);
    return <QtyStepper value={qty} onChange={setQty} max={max} />;
  }
  it("buttons and arrow keys, between 1 and max", () => {
    render(<Harness />);
    const input = screen.getByLabelText("Quantity") as HTMLInputElement;
    for (let i = 0; i < 9; i++) fireEvent.click(screen.getByRole("button", { name: "One more" }));
    expect(input.value).toBe("5");
    fireEvent.keyDown(input, { key: "ArrowDown" });
    expect(input.value).toBe("4");
    for (let i = 0; i < 9; i++) fireEvent.keyDown(input, { key: "ArrowDown" });
    expect(input.value).toBe("1");
    fireEvent.keyDown(input, { key: "ArrowUp" });
    expect(input.value).toBe("2");
  });
  it("respects a custom max", () => {
    render(<Harness max={3} />);
    for (let i = 0; i < 5; i++) fireEvent.click(screen.getByRole("button", { name: "One more" }));
    expect((screen.getByLabelText("Quantity") as HTMLInputElement).value).toBe("3");
  });
});
