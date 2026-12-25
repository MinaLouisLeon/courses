import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Badge, IconButton, PriceTag, ProductCard } from "./ProductCard.tsx";
import { HEADPHONES, LAMP } from "./types.ts";

afterEach(cleanup);

describe("ProductCard", () => {
  it("shows the product and calls onAdd with its id", () => {
    const added: string[] = [];
    render(<ProductCard product={LAMP} onAdd={(id) => added.push(id)} />);
    expect(screen.getByRole("heading").textContent).toBe("Arc LED desk lamp");
    expect(screen.getByText("Three colour temperatures.")).toBeTruthy();
    expect(screen.getByText("Sale")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Add Arc LED desk lamp to cart" }));
    expect(added).toEqual(["lamp"]);
  });
  it("disables the button when sold out, and compact hides the description", () => {
    render(<ProductCard product={HEADPHONES} onAdd={() => {}} compact />);
    expect((screen.getByRole("button") as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByText("Sold out")).toBeTruthy();
    expect(screen.queryByText("30 hours of quiet.")).toBeNull();
  });
});

describe("small components", () => {
  it("PriceTag shows the old price only when there is one", () => {
    const { container } = render(<PriceTag amount={650} was={750} />);
    expect(container.querySelector("del")?.textContent).toBe("750 EGP");
    cleanup();
    const second = render(<PriceTag amount={350} />);
    expect(second.container.querySelector("del")).toBeNull();
  });
  it("Badge and IconButton pass their props through", () => {
    let clicks = 0;
    render(
      <>
        <Badge variant="new">New</Badge>
        <IconButton label="Remove lamp" onClick={() => clicks++} className="icon">×</IconButton>
      </>,
    );
    expect(screen.getByText("New").className).toBe("badge badge--new");
    const button = screen.getByRole("button", { name: "Remove lamp" });
    expect(button.className).toBe("icon");
    fireEvent.click(button);
    expect(clicks).toBe(1);
  });
});
