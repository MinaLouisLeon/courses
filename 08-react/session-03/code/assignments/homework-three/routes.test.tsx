import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router";
import { latency } from "../../src/data/api.ts";
import { productLoader, productsLoader, routes } from "./routes.tsx";

beforeAll(() => {
  latency.ms = 0; // the pretend server answers at once in tests
});
afterEach(cleanup);
const renderAt = (path: string) => render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />);

describe("loaders", () => {
  it("productsLoader returns every product", async () => {
    const { products } = await productsLoader();
    expect(products).toHaveLength(6);
  });
  it("productLoader returns one product, or throws a 404", async () => {
    const args = (productId: string) => ({ params: { productId }, request: new Request("http://shoplite.test/"), context: undefined }) as never;
    expect((await productLoader(args("hub"))).product.name).toBe("7-in-1 USB-C hub");
    await expect(productLoader(args("sofa"))).rejects.toMatchObject({ init: { status: 404 } });
  });
});

describe("routes", () => {
  it("renders the products page with the loader's data, inside the layout", async () => {
    renderAt("/products");
    const list = await screen.findByRole("list", { name: "Products" });
    expect(within(list).getAllByRole("listitem")).toHaveLength(6);
    expect(within(list).getByRole("link", { name: "Arc LED desk lamp" }).getAttribute("href")).toBe("/products/lamp");
    expect(screen.getByRole("navigation", { name: "Main" })).toBeTruthy();
  });
  it("renders a product page from its loader", async () => {
    renderAt("/products/keyboard");
    expect((await screen.findByRole("heading", { level: 1 })).textContent).toBe("KX-80 mechanical keyboard");
    expect(document.querySelector("p.price")?.textContent).toBe("1,450 EGP");
  });
  it("shows the error element for a missing product and for an unknown address", async () => {
    renderAt("/products/sofa");
    expect((await screen.findByRole("heading", { level: 1 })).textContent).toBe("Not found");
    expect(screen.getByText("We don't sell “sofa”.")).toBeTruthy();
    cleanup();
    renderAt("/nowhere");
    expect((await screen.findByRole("heading", { level: 1 })).textContent).toBe("Not found");
  });
  it("navigates from the list to a product", async () => {
    const user = userEvent.setup();
    renderAt("/products");
    await user.click(await screen.findByRole("link", { name: "Commuter laptop backpack" }));
    expect((await screen.findByRole("heading", { level: 1, name: "Commuter laptop backpack" }))).toBeTruthy();
  });
  it("loads the admin page lazily", async () => {
    const admin = routes[0]!.children!.find((r) => r.path === "admin")!;
    expect(admin.lazy).toBeTypeOf("function");
    expect(admin.element).toBeUndefined();
    renderAt("/admin");
    expect((await screen.findByRole("heading", { level: 1 })).textContent).toBe("Store admin");
  });
});
