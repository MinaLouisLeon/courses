import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { CouponInput, Modal, withLoading } from "./advanced.jsx";

afterEach(cleanup);

describe("CouponInput", () => {
  it("exposes focus, clear and value through its ref", async () => {
    const user = userEvent.setup();
    const ref = createRef();
    render(<CouponInput ref={ref} />);
    const input = screen.getByLabelText("Coupon code");
    expect(ref.current).not.toBe(input); // an API object, not the DOM node
    expect(Object.keys(ref.current).sort()).toEqual(["clear", "focus", "value"]);
    ref.current.focus();
    expect(document.activeElement).toBe(input);
    await user.type(input, "  save10 ");
    expect(ref.current.value()).toBe("SAVE10");
    ref.current.clear();
    expect(input.value).toBe("");
  });
});

describe("withLoading", () => {
  function Greeting({ name }) {
    return <p>Hello, {name}</p>;
  }
  const GreetingWithLoading = withLoading(Greeting);

  it("shows Loading… or the wrapped component with the other props", () => {
    const { rerender } = render(<GreetingWithLoading loading name="Layla" />);
    expect(screen.getByRole("status").textContent).toBe("Loading…");
    rerender(<GreetingWithLoading loading={false} name="Layla" />);
    expect(screen.getByText("Hello, Layla")).toBeTruthy();
  });
  it("has a helpful displayName", () => {
    expect(GreetingWithLoading.displayName).toBe("withLoading(Greeting)");
  });
});

describe("Modal", () => {
  it("renders nothing when closed", () => {
    render(<Modal open={false} title="Delivery" onClose={() => {}}>Body</Modal>);
    expect(screen.queryByRole("dialog")).toBeNull();
  });
  it("renders into document.body, outside its parent, and focuses Close", () => {
    const { container } = render(<div><Modal open title="Delivery" onClose={() => {}}><p>60 EGP</p></Modal></div>);
    const dialog = screen.getByRole("dialog", { name: "Delivery" });
    expect(dialog.getAttribute("aria-modal")).toBe("true");
    expect(container.contains(dialog)).toBe(false);
    expect(dialog.parentElement).toBe(document.body);
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Close" }));
  });
  it("closes with the button and with Escape", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<Modal open title="Delivery" onClose={onClose}>Body</Modal>);
    await user.click(screen.getByRole("button", { name: "Close" }));
    fireEvent.keyDown(document, { key: "Escape" });
    fireEvent.keyDown(document, { key: "Enter" });
    expect(onClose).toHaveBeenCalledTimes(2);
  });
  it("lets clicks bubble to its React parent", async () => {
    const user = userEvent.setup();
    const onParentClick = vi.fn();
    render(<div onClick={onParentClick}><Modal open title="Delivery" onClose={() => {}}><button type="button">Inside</button></Modal></div>);
    await user.click(screen.getByRole("button", { name: "Inside" }));
    expect(onParentClick).toHaveBeenCalledTimes(1);
  });
});
