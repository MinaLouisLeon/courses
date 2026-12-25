// Don't change this file. The behaviour tests pass before you start: keep them passing while you split the panel.
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CheckoutPanel } from "./CheckoutPanel.tsx";

const lines = [
  { id: "lamp", name: "Desk lamp", price: 650, qty: 1 },
  { id: "hub", name: "USB-C hub", price: 900, qty: 1 },
];
const total = (term: string) => screen.getByText(term, { selector: "dt" }).nextElementSibling;

describe("CheckoutPanel (behaviour)", () => {
  it("changes quantities, up to 5, and removes lines", async () => {
    const user = userEvent.setup();
    render(<CheckoutPanel initialLines={lines} />);
    for (let i = 0; i < 4; i++)
      await user.click(screen.getByRole("button", { name: "One more Desk lamp" }));
    expect(screen.getByRole("status", { name: "Quantity of Desk lamp" })).toHaveTextContent("5");
    expect(screen.getByRole("button", { name: "One more Desk lamp" })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "One fewer USB-C hub" }));
    expect(
      within(screen.getByRole("list", { name: "Cart" })).getAllByRole("listitem"),
    ).toHaveLength(1);
    await user.click(screen.getByRole("button", { name: "Remove Desk lamp" }));
    expect(screen.getByText("Your cart is empty.")).toBeInTheDocument();
  });

  it("checks the coupon, then applies it", async () => {
    const user = userEvent.setup();
    render(<CheckoutPanel initialLines={lines} />);
    await user.click(screen.getByRole("button", { name: "Apply" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Enter a coupon code");
    await user.type(screen.getByLabelText("Coupon"), "free");
    await user.click(screen.getByRole("button", { name: "Apply" }));
    expect(screen.getByRole("alert")).toHaveTextContent('"FREE" isn\'t a valid coupon');
    expect(screen.getByLabelText("Coupon")).toHaveAttribute("aria-invalid", "true");
    await user.clear(screen.getByLabelText("Coupon"));
    await user.type(screen.getByLabelText("Coupon"), " save10 ");
    await user.click(screen.getByRole("button", { name: "Apply" }));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.getByText("Coupon SAVE10 applied.")).toBeInTheDocument();
    expect(total("Discount")).toHaveTextContent("−155 EGP");
  });

  it("works out delivery and the total", async () => {
    const user = userEvent.setup();
    render(<CheckoutPanel initialLines={lines} />);
    expect(total("Delivery")).toHaveTextContent("Choose a governorate");
    expect(total("Total")).toHaveTextContent("1,550 EGP");
    await user.selectOptions(screen.getByLabelText("Deliver to"), "Luxor");
    expect(total("Delivery")).toHaveTextContent("Free");
    await user.click(screen.getByRole("button", { name: "Remove USB-C hub" }));
    expect(total("Delivery")).toHaveTextContent("85 EGP");
    expect(total("Total")).toHaveTextContent("735 EGP");
  });
});
