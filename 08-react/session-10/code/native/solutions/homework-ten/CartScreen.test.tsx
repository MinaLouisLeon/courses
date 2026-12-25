import { render, screen, userEvent, within } from "@testing-library/react-native";
import { CartProvider } from "../../src/cart/CartProvider";
import type { CartLine } from "../../src/cart/cartReducer";
import { CartScreen } from "./CartScreen";

async function renderCart(initial: CartLine[]) {
  const onBrowse = jest.fn();
  const onCheckout = jest.fn();
  const user = userEvent.setup();
  await render(
    <CartProvider initial={initial}>
      <CartScreen onBrowse={onBrowse} onCheckout={onCheckout} />
    </CartProvider>,
  );
  return { onBrowse, onCheckout, user };
}
const totals = () => within(screen.getByLabelText("Totals"));

test("shows an empty state with a way back to the products", async () => {
  const { onBrowse, user } = await renderCart([]);
  expect(screen.getByText("Your cart is empty.")).toBeOnTheScreen();
  await user.press(screen.getByRole("button", { name: "Browse products" }));
  expect(onBrowse).toHaveBeenCalled();
});

test("lists each line with its quantity and line price", async () => {
  await renderCart([{ id: "lamp", qty: 2 }, { id: "hub", qty: 1 }]);
  const lamp = within(screen.getByLabelText("Arc LED desk lamp, quantity 2"));
  expect(lamp.getByText("1,300 EGP")).toBeOnTheScreen();
  expect(screen.getByLabelText("7-in-1 USB-C hub, quantity 1")).toBeOnTheScreen();
});

test("shows the subtotal, free shipping from 1,000 EGP, and the total", async () => {
  await renderCart([{ id: "lamp", qty: 2 }]);
  expect(totals().getByText("Subtotal: 1,300 EGP")).toBeOnTheScreen();
  expect(totals().getByText("Shipping: Free")).toBeOnTheScreen();
  expect(totals().getByText("Total: 1,300 EGP")).toBeOnTheScreen();
});

test("charges 60 EGP shipping below 1,000 EGP", async () => {
  await renderCart([{ id: "mouse", qty: 1 }]);
  expect(totals().getByText("Shipping: 60 EGP")).toBeOnTheScreen();
  expect(totals().getByText("Total: 410 EGP")).toBeOnTheScreen();
});

test("changes quantities with − and +, and removes a line at 0", async () => {
  const { user } = await renderCart([{ id: "lamp", qty: 1 }, { id: "mouse", qty: 1 }]);
  const lamp = () => within(screen.getByLabelText(/^Arc LED desk lamp, quantity/));
  await user.press(lamp().getByRole("button", { name: "+" }));
  expect(screen.getByLabelText("Arc LED desk lamp, quantity 2")).toBeOnTheScreen();
  await user.press(lamp().getByRole("button", { name: "−" }));
  await user.press(lamp().getByRole("button", { name: "−" }));
  expect(screen.queryByLabelText(/^Arc LED desk lamp/)).not.toBeOnTheScreen();
  expect(totals().getByText("Subtotal: 350 EGP")).toBeOnTheScreen();
});

test("disables + at the product's stock", async () => {
  await renderCart([{ id: "lamp", qty: 8 }]);
  const plus = within(screen.getByLabelText("Arc LED desk lamp, quantity 8")).getByRole("button", { name: "+" });
  expect(plus).toBeDisabled();
});

test("checks out", async () => {
  const { onCheckout, user } = await renderCart([{ id: "hub", qty: 2 }]);
  await user.press(screen.getByRole("button", { name: "Checkout" }));
  expect(onCheckout).toHaveBeenCalled();
});
