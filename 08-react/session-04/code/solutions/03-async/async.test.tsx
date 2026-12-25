import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { call, delay, put } from "redux-saga/effects";
import { failures, latency, resetServer, searchProducts, stats } from "../../src/data/api.ts";
import { PRODUCTS } from "../../src/data/products.ts";
import { fetchProducts } from "./productsSlice.ts";
import { runSearch } from "./sagas.ts";
import { searchChanged, searchFailed, searchSucceeded } from "./searchSlice.ts";
import { makeStore } from "./store.ts";
import { ProductList } from "./ProductList.tsx";

beforeEach(() => {
  resetServer();
  latency.ms = 0;
});
afterEach(cleanup);
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

describe("fetchProducts (thunk)", () => {
  it("goes through loading to succeeded", async () => {
    const store = makeStore();
    const promise = store.dispatch(fetchProducts());
    expect(store.getState().products.status).toBe("loading");
    await promise;
    expect(store.getState().products.status).toBe("succeeded");
    expect(store.getState().products.items).toHaveLength(6);
  });
  it("stores the error message when the request fails", async () => {
    const store = makeStore();
    failures.next = true;
    await store.dispatch(fetchProducts());
    expect(store.getState().products).toMatchObject({ status: "failed", error: "Server unavailable" });
  });
  it("doesn't send a second request while loading or after success", async () => {
    const store = makeStore();
    await Promise.all([store.dispatch(fetchProducts()), store.dispatch(fetchProducts())]);
    await store.dispatch(fetchProducts());
    expect(stats.products).toBe(1);
  });
});

describe("ProductList", () => {
  it("shows a loading message, then the products", async () => {
    render(<Provider store={makeStore()}><ProductList /></Provider>);
    expect(screen.getByRole("status").textContent).toBe("Loading products…");
    const list = await screen.findByRole("list", { name: "Products" });
    expect(within(list).getAllByRole("listitem")[0]!.textContent).toBe("Glide M2 wireless mouse · 350 EGP");
  });
  it("shows the error and tries again", async () => {
    const user = userEvent.setup();
    failures.next = true;
    render(<Provider store={makeStore()}><ProductList /></Provider>);
    expect((await screen.findByRole("alert")).textContent).toBe("Couldn't load products: Server unavailable");
    await user.click(screen.getByRole("button", { name: "Try again" }));
    expect(await screen.findByRole("list", { name: "Products" })).toBeTruthy();
  });
});

describe("runSearch (saga), step by step", () => {
  it("yields delay, call and put effects", () => {
    const saga = runSearch(searchChanged("lamp"));
    expect(saga.next().value).toEqual(delay(300));
    expect(saga.next().value).toEqual(call(searchProducts, "lamp"));
    const results = [PRODUCTS[3]!];
    expect(saga.next(results).value).toEqual(put(searchSucceeded(results)));
    expect(saga.next().done).toBe(true);
  });
  it("puts searchFailed on an error, and stops at once for an empty query", () => {
    const saga = runSearch(searchChanged("lamp"));
    saga.next();
    saga.next();
    expect(saga.throw(new Error("Server unavailable")).value).toEqual(put(searchFailed("Server unavailable")));
    expect(runSearch(searchChanged("   ")).next().done).toBe(true);
  });
});

describe("watchSearch (saga) in the store", () => {
  it("debounces: only the last of several quick searches reaches the server", async () => {
    const store = makeStore();
    store.dispatch(searchChanged("l"));
    store.dispatch(searchChanged("la"));
    store.dispatch(searchChanged("lamp"));
    expect(store.getState().search.status).toBe("loading");
    await wait(400);
    expect(stats.search).toBe(1);
    expect(store.getState().search.status).toBe("succeeded");
    expect(store.getState().search.results.map((p) => p.id)).toEqual(["lamp"]);
  });
});
