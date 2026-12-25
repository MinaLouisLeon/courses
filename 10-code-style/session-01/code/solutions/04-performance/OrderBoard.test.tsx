// Don't change this file. Three tests fail before you start; all of them must pass at the end.
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { OrderBoard } from "./OrderBoard.tsx";
import { makeOrders } from "./orders.ts";
import { renderLog, resetRenderLog } from "./renderLog.ts";

const orders = makeOrders(40);

beforeEach(() => resetRenderLog());

describe("OrderBoard (behaviour)", () => {
  it("marks orders packed and counts them", async () => {
    const user = userEvent.setup();
    render(<OrderBoard initialOrders={orders} />);
    await user.click(screen.getByRole("button", { name: "Mark SL-1003 packed" }));
    await user.click(screen.getByRole("button", { name: "Mark SL-1007 packed" }));
    expect(screen.getByRole("button", { name: "SL-1003 packed" })).toBeDisabled();
    expect(screen.getByText("2 of 40 packed")).toBeInTheDocument();
  });

  it("keeps each selection with its order when the order changes", async () => {
    const user = userEvent.setup();
    render(<OrderBoard initialOrders={orders} />);
    await user.click(screen.getByRole("checkbox", { name: "Select SL-1001" }));
    await user.click(screen.getByRole("button", { name: "Newest first" }));
    expect(screen.getByRole("checkbox", { name: "Select SL-1001" })).toBeChecked();
    expect(screen.getByRole("checkbox", { name: "Select SL-1040" })).not.toBeChecked();
  });
});

describe("OrderBoard (renders)", () => {
  it("typing the courier note doesn't re-render any order row", async () => {
    const user = userEvent.setup();
    render(<OrderBoard initialOrders={orders} />);
    resetRenderLog();
    await user.type(screen.getByRole("textbox", { name: "Note for the courier" }), "Ring twice");
    expect(renderLog.OrderRow ?? 0).toBe(0);
  });

  it("packing one order re-renders only that row", async () => {
    const user = userEvent.setup();
    render(<OrderBoard initialOrders={orders} />);
    resetRenderLog();
    await user.click(screen.getByRole("button", { name: "Mark SL-1020 packed" }));
    expect(renderLog.OrderRow).toBe(1);
  });
});
