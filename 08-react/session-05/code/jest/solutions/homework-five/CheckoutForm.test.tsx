// Homework five solution.
import { describe, expect, it, jest } from "@jest/globals";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { delay, http, HttpResponse } from "msw";
import { server } from "../../src/mocks/server.ts";
import { CheckoutForm } from "../../src/components/CheckoutForm.tsx";

const items = [{ id: "lamp", qty: 2 }];

async function fill(user: ReturnType<typeof userEvent.setup>, { name = "Layla Hassan", phone = "010 1234 5678", city = "Alexandria" } = {}) {
  if (name) await user.type(screen.getByLabelText("Full name"), name);
  if (phone) await user.type(screen.getByLabelText("Mobile number"), phone);
  if (city) await user.selectOptions(screen.getByLabelText("City"), city);
}

describe("CheckoutForm", () => {
  it("shows an error for each missing or invalid field and sends nothing", async () => {
    const user = userEvent.setup();
    let requests = 0;
    server.use(http.post("*/api/orders", () => { requests++; return HttpResponse.json({ orderId: "X" }); }));
    render(<CheckoutForm items={items} onPlaced={() => {}} />);
    await user.click(screen.getByRole("button", { name: "Place order" }));
    expect(screen.getByText("Enter your name")).toBeInTheDocument();
    expect(screen.getByText("Enter an Egyptian mobile number")).toBeInTheDocument();
    expect(screen.getByLabelText("Mobile number")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByLabelText("Mobile number")).toHaveAccessibleDescription("Enter an Egyptian mobile number");
    expect(requests).toBe(0);
  });

  it("rejects mobile numbers that don't start with 010, 011, 012 or 015", async () => {
    const user = userEvent.setup();
    render(<CheckoutForm items={items} onPlaced={() => {}} />);
    await fill(user, { phone: "013 1234 5678" });
    await user.click(screen.getByRole("button", { name: "Place order" }));
    expect(screen.getByText("Enter an Egyptian mobile number")).toBeInTheDocument();
  });

  it("sends the order with the phone's spaces removed", async () => {
    const user = userEvent.setup();
    let body: unknown;
    server.use(http.post("*/api/orders", async ({ request }) => { body = await request.json(); return HttpResponse.json({ orderId: "SL-7" }, { status: 201 }); }));
    render(<CheckoutForm items={items} onPlaced={() => {}} />);
    await fill(user);
    await user.click(screen.getByRole("button", { name: "Place order" }));
    await screen.findByRole("status");
    expect(body).toEqual({ name: "Layla Hassan", phone: "01012345678", city: "Alexandria", items });
  });

  it("disables the button while the order is being placed", async () => {
    const user = userEvent.setup();
    server.use(http.post("*/api/orders", async () => { await delay(50); return HttpResponse.json({ orderId: "SL-8" }, { status: 201 }); }));
    render(<CheckoutForm items={items} onPlaced={() => {}} />);
    await fill(user);
    await user.click(screen.getByRole("button", { name: "Place order" }));
    expect(screen.getByRole("button", { name: "Placing order…" })).toBeDisabled();
    await screen.findByRole("status");
  });

  it("shows the order number and calls onPlaced", async () => {
    const user = userEvent.setup();
    const onPlaced = jest.fn();
    server.use(http.post("*/api/orders", () => HttpResponse.json({ orderId: "SL-1042" }, { status: 201 })));
    render(<CheckoutForm items={items} onPlaced={onPlaced} />);
    await fill(user);
    await user.click(screen.getByRole("button", { name: "Place order" }));
    expect(await screen.findByRole("status")).toHaveTextContent("Order SL-1042 placed.");
    expect(onPlaced).toHaveBeenCalledWith("SL-1042");
  });

  it("shows the server's message when the order fails", async () => {
    const user = userEvent.setup();
    server.use(http.post("*/api/orders", () => HttpResponse.json({ message: "We don't deliver there yet." }, { status: 422 })));
    render(<CheckoutForm items={items} onPlaced={() => {}} />);
    await fill(user);
    await user.click(screen.getByRole("button", { name: "Place order" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("We don't deliver there yet.");
    expect(screen.getByRole("button", { name: "Place order" })).toBeEnabled();
  });
});
