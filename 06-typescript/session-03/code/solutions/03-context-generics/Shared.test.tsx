import { afterEach, describe, expect, it } from "vitest";
import { useState } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { CartProvider, List, Select, useCart } from "./Shared.tsx";

afterEach(cleanup);

function Count() {
  const { count, lines } = useCart();
  return <p role="status">{count} items, {lines.length} lines</p>;
}
function Add({ id }: { id: string }) {
  const { add } = useCart();
  return <button type="button" onClick={() => add(id)}>Add {id}</button>;
}

describe("CartContext", () => {
  it("shares the cart between components", () => {
    render(
      <CartProvider>
        <Count />
        <Add id="lamp" />
        <Add id="mouse" />
      </CartProvider>,
    );
    fireEvent.click(screen.getByText("Add lamp"));
    fireEvent.click(screen.getByText("Add lamp"));
    fireEvent.click(screen.getByText("Add mouse"));
    expect(screen.getByRole("status").textContent).toBe("3 items, 2 lines");
  });
  it("useCart outside the provider throws a clear error", () => {
    const error = console.error;
    console.error = () => {};
    expect(() => render(<Count />)).toThrow("useCart must be used inside <CartProvider>");
    console.error = error;
  });
});

describe("generic components", () => {
  it("List renders items or the empty message", () => {
    render(<List items={[{ id: "a", n: 1 }, { id: "b", n: 2 }]} getKey={(x) => x.id} renderItem={(x) => `item ${x.n}`} />);
    expect(screen.getAllByRole("listitem").map((li) => li.textContent)).toEqual(["item 1", "item 2"]);
    cleanup();
    render(<List items={[]} getKey={String} renderItem={String} />);
    expect(screen.getByText("Nothing here yet.")).toBeTruthy();
    cleanup();
    render(<List items={[]} getKey={String} renderItem={String} empty="Your cart is empty." />);
    expect(screen.getByText("Your cart is empty.")).toBeTruthy();
  });
  it("Select calls onChange with the option", () => {
    function Harness() {
      const [sort, setSort] = useState<"featured" | "price">("featured");
      return (
        <>
          <Select label="Sort" value={sort} options={["featured", "price"]} onChange={setSort} />
          <p role="status">{sort}</p>
        </>
      );
    }
    render(<Harness />);
    fireEvent.change(screen.getByLabelText("Sort"), { target: { value: "price" } });
    expect(screen.getByRole("status").textContent).toBe("price");
  });
});
