// The product list, rendered in the whole app (router, store, pretend API).
import { screen, waitFor, within } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { renderApp } from "../../../test/renderApp.tsx";
import { server } from "../../mocks/server.ts";

const names = () => within(screen.getByRole("region", { name: "Results" })).getAllByRole("heading", { level: 3 }).map((h) => h.textContent);

describe("products page", () => {
  it("reads the filters from the address", async () => {
    renderApp("/products?category=accessories&sort=price-desc");
    expect(await screen.findByRole("heading", { level: 1, name: "Accessories" })).toBeInTheDocument();
    await waitFor(() => expect(names()).toEqual(["7-in-1 USB-C hub", "Arc LED desk lamp"]));
    expect(screen.getByLabelText("Sort by")).toHaveValue("price-desc");
  });

  it("puts each change in the address, and Back undoes it", async () => {
    const { user, router } = renderApp("/products");
    await screen.findByText("6 products");
    await user.click(screen.getByLabelText("In stock only"));
    expect(await screen.findByText("5 products")).toBeInTheDocument();
    expect(router.state.location.search).toBe("?stock=1");
    await router.navigate(-1);
    expect(await screen.findByText("6 products")).toBeInTheDocument();
  });

  it("searches as you type and shows an empty state with a way out", async () => {
    const { user } = renderApp("/products");
    await screen.findByText("6 products");
    await user.type(screen.getByLabelText("Search", { selector: "#filter-q" }), "usb-c");
    expect(await screen.findByText(/2 products for “usb-c”/)).toBeInTheDocument();
    await user.type(screen.getByLabelText("Search", { selector: "#filter-q" }), "zzz");
    expect(await screen.findByText(/No products match/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "clear the filters" }));
    expect(await screen.findByText("6 products")).toBeInTheDocument();
  });

  it("shows an error with Try again when the API fails", async () => {
    server.use(http.get("*/api/products", () => HttpResponse.json({ message: "Down for maintenance." }, { status: 503 }), { once: true }));
    const { user } = renderApp("/products");
    expect(await screen.findByRole("alert")).toHaveTextContent("Down for maintenance.");
    await user.click(screen.getByRole("button", { name: "Try again" }));
    expect(await screen.findByText("6 products")).toBeInTheDocument();
  });
});
