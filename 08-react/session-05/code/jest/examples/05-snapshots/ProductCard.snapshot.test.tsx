// Snapshot tests: save the rendered output once, then fail when it changes. Useful for small, stable output only.
import { describe, expect, it } from "@jest/globals";
import { render } from "@testing-library/react";
import { PRODUCTS } from "../../src/data/products.ts";
import { ProductCard } from "../../src/components/ProductCard.tsx";

describe("ProductCard snapshots", () => {
  it("matches the saved markup for a sold-out product", () => {
    const { container } = render(<ProductCard product={PRODUCTS.find((p) => p.id === "headphones")!} onAdd={() => {}} />);
    expect(container.firstChild).toMatchSnapshot(); // stored in __snapshots__/ProductCard.snapshot.test.tsx.snap
  });
  it("matches an inline snapshot of the price", () => {
    const { container } = render(<ProductCard product={PRODUCTS.find((p) => p.id === "lamp")!} onAdd={() => {}} />);
    expect(container.querySelector(".price")?.textContent).toMatchInlineSnapshot(`"650 EGP 750 EGP"`);
  });
});
