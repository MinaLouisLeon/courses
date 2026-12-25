// Don't change this file. Three tests fail before you start; all of them must pass at the end.
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BundleBuilder } from "./BundleBuilder.tsx";

const status = () => screen.getByRole("status");

describe("BundleBuilder", () => {
  it("adds items and shows the totals", async () => {
    const user = userEvent.setup();
    render(<BundleBuilder />);
    await user.click(screen.getByRole("button", { name: "Add Keyboard" }));
    await user.click(screen.getByRole("button", { name: "Add Mouse" }));
    expect(status()).toHaveTextContent("2 of 4 items · 1800 EGP · total 1800 EGP");
  });

  it("gives 10% off from 3 items, and stops at 4", async () => {
    const user = userEvent.setup();
    render(<BundleBuilder />);
    for (const name of ["Keyboard", "Mouse", "USB-C hub"])
      await user.click(screen.getByRole("button", { name: `Add ${name}` }));
    expect(status()).toHaveTextContent(
      "3 of 4 items · 2700 EGP · −270 EGP bundle discount · total 2430 EGP",
    );
    await user.click(screen.getByRole("button", { name: "Add Desk lamp" }));
    expect(screen.getByRole("button", { name: "Add Mouse" })).toBeDisabled();
  });

  it("'Add two' adds two", async () => {
    const user = userEvent.setup();
    render(<BundleBuilder />);
    await user.click(screen.getByRole("button", { name: "Add two Mouse" }));
    expect(status()).toHaveTextContent("2 of 4 items · 700 EGP");
  });

  it("drops the discount when the bundle goes below 3 items", async () => {
    const user = userEvent.setup();
    render(<BundleBuilder />);
    for (const name of ["Mouse", "Mouse", "Desk lamp"])
      await user.click(screen.getByRole("button", { name: `Add ${name}` }));
    await user.click(screen.getByRole("button", { name: "Remove Desk lamp 3" }));
    expect(status()).toHaveTextContent("2 of 4 items · 700 EGP · total 700 EGP");
  });
});
