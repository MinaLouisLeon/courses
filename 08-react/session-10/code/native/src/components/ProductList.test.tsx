// React Native Testing Library: the same ideas as on the web (Session 5), with async render and press().
import { fireEvent, render, screen, userEvent } from "@testing-library/react-native";
import { PRODUCTS } from "../data/products";
import { ProductList } from "./ProductList";

test("lists the products and opens one", async () => {
  const onSelect = jest.fn();
  const user = userEvent.setup();
  await render(<ProductList products={PRODUCTS} onSelect={onSelect} />);
  expect(screen.getByText("Arc LED desk lamp")).toBeOnTheScreen();
  await user.press(screen.getByRole("button", { name: "Arc LED desk lamp, 650 EGP" }));
  expect(onSelect).toHaveBeenCalledWith("lamp");
});

test("filters as you type, and says when nothing matches", async () => {
  await render(<ProductList products={PRODUCTS} onSelect={() => {}} />);
  await fireEvent.changeText(screen.getByLabelText("Search products"), "usb");
  expect(screen.getByText("7-in-1 USB-C hub")).toBeOnTheScreen();
  expect(screen.queryByText("Arc LED desk lamp")).not.toBeOnTheScreen();
  await fireEvent.changeText(screen.getByLabelText("Search products"), "sofa");
  expect(screen.getByText("No products match “sofa”.")).toBeOnTheScreen();
});

test("announces sold-out products", async () => {
  await render(<ProductList products={PRODUCTS} onSelect={() => {}} />);
  expect(screen.getByRole("button", { name: "Calm H5 noise-cancelling headphones, 2,300 EGP, sold out" })).toBeOnTheScreen();
});
