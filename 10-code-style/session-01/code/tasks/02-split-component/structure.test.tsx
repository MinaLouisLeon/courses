// Don't change this file. It checks the new structure: a hook with the logic, and three components with the markup.
// Each test fails until its file exists (the starter has only CheckoutPanel.tsx).
import { act, render, renderHook, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { CartLine } from "./checkout.ts";

// Loaded by name, so a missing file fails only its own test
const load = (file: string) =>
  import(/* @vite-ignore */ `./${file}`) as Promise<Record<string, unknown>>;
type Fn = (...args: never[]) => unknown;
async function exported<T extends Fn>(file: string, name: string): Promise<T> {
  const module = await load(file);
  expect(typeof module[name], `${file} should export ${name}`).toBe("function");
  return module[name] as T;
}

const lines: CartLine[] = [
  { id: "lamp", name: "Desk lamp", price: 650, qty: 1 },
  { id: "hub", name: "USB-C hub", price: 900, qty: 1 },
];

interface Checkout {
  lines: CartLine[];
  changeQty: (id: string, qty: number) => void;
  coupon: string | null;
  applyCoupon: (code: string) => string | null;
  governorate: string;
  setGovernorate: (governorate: string) => void;
  totals: { subtotal: number; discount: number; delivery: number | null; total: number };
}

describe("the new structure", () => {
  it("useCheckout.ts: the logic, with no markup", async () => {
    const useCheckout = await exported<(lines: CartLine[]) => Checkout>(
      "useCheckout.ts",
      "useCheckout",
    );
    const { result } = renderHook(() => useCheckout(lines));
    expect(result.current.totals).toEqual({
      subtotal: 1550,
      discount: 0,
      delivery: null,
      total: 1550,
    });

    let error: string | null = null;
    act(() => void (error = result.current.applyCoupon("nope")));
    expect(error).toBe('"NOPE" isn\'t a valid coupon');
    act(() => void (error = result.current.applyCoupon(" welcome5 ")));
    expect(error).toBeNull();
    expect(result.current.coupon).toBe("WELCOME5");

    act(() => result.current.setGovernorate("Cairo"));
    act(() => result.current.changeQty("hub", 0));
    expect(result.current.lines.map((line) => line.id)).toEqual(["lamp"]);
    expect(result.current.totals).toEqual({
      subtotal: 650,
      discount: 33,
      delivery: 50,
      total: 667,
    });
  });

  it("CartLines.tsx: shows lines and reports changes", async () => {
    const CartLines = await exported<
      (props: {
        lines: CartLine[];
        onChangeQty: (id: string, qty: number) => void;
      }) => React.ReactNode
    >("CartLines.tsx", "CartLines");
    const onChangeQty = vi.fn();
    render(<CartLines lines={lines} onChangeQty={onChangeQty} />);
    await userEvent.click(screen.getByRole("button", { name: "One more USB-C hub" }));
    await userEvent.click(screen.getByRole("button", { name: "Remove Desk lamp" }));
    expect(onChangeQty.mock.calls).toEqual([
      ["hub", 2],
      ["lamp", 0],
    ]);
  });

  it("CouponForm.tsx: shows the error that onApply returns", async () => {
    const CouponForm = await exported<
      (props: {
        applied: string | null;
        onApply: (code: string) => string | null;
      }) => React.ReactNode
    >("CouponForm.tsx", "CouponForm");
    const onApply = vi.fn((code: string) => (code === "x" ? "Not valid" : null));
    render(<CouponForm applied={null} onApply={onApply} />);
    await userEvent.type(screen.getByLabelText("Coupon"), "x");
    await userEvent.click(screen.getByRole("button", { name: "Apply" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Not valid");
    expect(onApply).toHaveBeenCalledWith("x");
  });

  it("Totals.tsx: shows the numbers it's given", async () => {
    const Totals = await exported<(props: Checkout["totals"]) => React.ReactNode>(
      "Totals.tsx",
      "Totals",
    );
    render(<Totals subtotal={2000} discount={200} delivery={0} total={1800} />);
    expect(screen.getByText("Discount", { selector: "dt" }).nextElementSibling).toHaveTextContent(
      "−200 EGP",
    );
    expect(screen.getByText("Delivery", { selector: "dt" }).nextElementSibling).toHaveTextContent(
      "Free",
    );
  });
});
