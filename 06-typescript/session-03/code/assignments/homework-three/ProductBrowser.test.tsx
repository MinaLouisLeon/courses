import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { createProductService, isProduct, parseProducts } from "./api.ts";
import { ProductBrowser } from "./ProductBrowser.tsx";
import type { Product, ProductService } from "./types.ts";

afterEach(cleanup);

const PRODUCTS: Product[] = [
  { id: "mouse", name: "Glide M2 wireless mouse", category: "Keyboards and mice", price: 350, was: null, stock: 42 },
  { id: "lamp", name: "Arc LED desk lamp", category: "Accessories", price: 650, was: 750, stock: 8 },
  { id: "hub", name: "7-in-1 USB-C hub", category: "Accessories", price: 900, was: null, stock: 15 },
];
const ok = (data: unknown): ProductService["list"] => async () => parseProducts(data);

describe("api", () => {
  it("isProduct checks every field", () => {
    expect(isProduct(PRODUCTS[0])).toBe(true);
    expect(isProduct({ ...PRODUCTS[0], price: "350" })).toBe(false);
    expect(isProduct({ ...PRODUCTS[0], was: undefined })).toBe(false);
    expect(isProduct(null)).toBe(false);
  });
  it("parseProducts throws on bad data", () => {
    expect(parseProducts(PRODUCTS)).toEqual(PRODUCTS);
    expect(() => parseProducts({})).toThrow("Expected a list of products");
    expect(() => parseProducts([PRODUCTS[0], { id: 1 }])).toThrow("Product 2 is invalid");
  });
  it("createProductService uses the fetcher it's given", async () => {
    const fake = (async () => new Response(JSON.stringify(PRODUCTS))) as typeof fetch;
    expect(await createProductService(fake, "/x.json").list()).toEqual(PRODUCTS);
    const failing = (async () => new Response("no", { status: 500 })) as typeof fetch;
    await expect(createProductService(failing, "/x.json").list()).rejects.toThrow("HTTP 500");
  });
});

describe("ProductBrowser", () => {
  it("shows loading, then the products", async () => {
    render(<ProductBrowser service={{ list: ok(PRODUCTS) }} />);
    expect(screen.getByText("Loading products…")).toBeTruthy();
    await waitFor(() => expect(screen.getAllByRole("listitem")).toHaveLength(3));
    expect(screen.getByRole("status").textContent).toBe("Showing 3 of 3 products");
  });
  it("searches and sorts", async () => {
    render(<ProductBrowser service={{ list: ok(PRODUCTS) }} />);
    await waitFor(() => screen.getByLabelText("Search"));
    fireEvent.change(screen.getByLabelText("Search"), { target: { value: "  LAMP" } });
    expect(screen.getAllByRole("listitem").map((li) => li.textContent)).toEqual(["Arc LED desk lamp: 650 EGP"]);
    fireEvent.change(screen.getByLabelText("Search"), { target: { value: "" } });
    fireEvent.change(screen.getByLabelText("Sort"), { target: { value: "price-desc" } });
    expect(screen.getAllByRole("listitem")[0]!.textContent).toBe("7-in-1 USB-C hub: 900 EGP");
    fireEvent.change(screen.getByLabelText("Search"), { target: { value: "zzz" } });
    expect(screen.getByText("No products match.")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("Showing 0 of 3 products");
  });
  it("shows an error and can retry", async () => {
    let calls = 0;
    const service: ProductService = {
      list: async () => {
        calls++;
        if (calls === 1) throw new Error("Network down");
        return PRODUCTS;
      },
    };
    render(<ProductBrowser service={service} />);
    await waitFor(() => expect(screen.getByRole("alert").textContent).toBe("Couldn't load products: Network down"));
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    await waitFor(() => expect(screen.getAllByRole("listitem")).toHaveLength(3));
  });
});
