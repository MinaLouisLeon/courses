// Don't change this file: it proves your clean-up kept the behaviour. (It passes before you start, too.)
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { OrderSummary } from "./OrderSummary.tsx";

const lines = [
  { id: "lamp", name: "Desk lamp", price: 650, qty: 1 },
  { id: "hub", name: "USB-C hub", price: 900, qty: 2 },
];

const row = (term: string) => screen.getByText(term, { selector: "dt" }).nextElementSibling;

describe("OrderSummary", () => {
  it("adds up the lines, with free delivery from 1,500 EGP", () => {
    render(<OrderSummary lines={lines} governorate="Aswan" />);
    expect(row("Subtotal")).toHaveTextContent("2,450 EGP");
    expect(row("Delivery")).toHaveTextContent("Free");
    expect(row("Total")).toHaveTextContent("2,450 EGP");
    expect(screen.queryByText("Discount")).not.toBeInTheDocument();
  });

  it("charges 50 EGP to Cairo and Giza, 85 EGP elsewhere, below 1,500 EGP", () => {
    const one = [lines[0]!];
    const { unmount } = render(<OrderSummary lines={one} governorate="Giza" />);
    expect(row("Total")).toHaveTextContent("700 EGP");
    unmount();
    render(<OrderSummary lines={one} governorate="Luxor" />);
    expect(row("Delivery")).toHaveTextContent("85 EGP");
  });

  it("applies SAVE10 (10%) and EID50 (500 EGP off orders from 1,000 EGP)", () => {
    const { unmount } = render(<OrderSummary lines={lines} governorate="Cairo" coupon="SAVE10" />);
    expect(row("Discount")).toHaveTextContent("−245 EGP");
    expect(row("Total")).toHaveTextContent("2,205 EGP");
    unmount();
    render(<OrderSummary lines={lines} governorate="Cairo" coupon="EID50" />);
    expect(row("Discount")).toHaveTextContent("−500 EGP");
    expect(row("Total")).toHaveTextContent("1,950 EGP");
  });

  it("hides and shows the items", async () => {
    const user = userEvent.setup();
    render(<OrderSummary lines={lines} governorate="Cairo" />);
    const list = screen.getByRole("list");
    expect(
      within(list)
        .getAllByRole("listitem")
        .map((li) => li.textContent),
    ).toEqual(["Desk lamp × 1: 650 EGP", "USB-C hub × 2: 1,800 EGP"]);
    await user.click(screen.getByRole("button", { name: "Hide items" }));
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Show items" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });
});
