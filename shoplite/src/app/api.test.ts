// RTK Query against the pretend API (MSW in Node): validation, caching, invalidation and errors.
import { http, HttpResponse } from "msw";
import { server } from "../mocks/server.ts";
import { db } from "../mocks/db.ts";
import { makeStore } from "./store.ts";
import { shopApi, toProblem } from "./api.ts";
import type { OrderRequest } from "../lib/types.ts";

const order = (change: Partial<OrderRequest> = {}): OrderRequest => ({
  lines: [{ id: "lamp", qty: 2 }],
  customer: { fullName: "Omar Fathy", mobile: "011 2345 6789", email: null },
  address: { governorate: "Cairo", city: "Nasr City", street: "10 Abbas El Akkad" },
  payment: "cod",
  coupon: "",
  ...change,
});

describe("products", () => {
  it("loads, validates and caches the catalogue", async () => {
    const store = makeStore({});
    const first = await store.dispatch(shopApi.endpoints.getProducts.initiate());
    expect(first.data).toHaveLength(6);
    const second = await store.dispatch(shopApi.endpoints.getProducts.initiate());
    expect(second.data).toBe(first.data);
    expect(db.requests).toBe(1); // the second call came from the cache
  });

  it("skips products that fail validation instead of trusting them", async () => {
    const warn = console.warn;
    console.warn = () => {};
    server.use(http.get("*/api/products", () => HttpResponse.json([{ id: "ok", name: "Fine", category: "Bags", price: 10, was: null, stock: 1, short: "s", description: "d", specs: {} }, { id: "Bad Id" }])));
    const store = makeStore({});
    const { data } = await store.dispatch(shopApi.endpoints.getProducts.initiate());
    console.warn = warn;
    expect(data?.map((p) => p.id)).toEqual(["ok"]);
  });

  it("reports a missing product as a 404", async () => {
    const store = makeStore({});
    const { error } = await store.dispatch(shopApi.endpoints.getProduct.initiate("sofa"));
    expect(error && "status" in error && error.status).toBe(404);
    expect(toProblem(error).message).toMatch(/no product/);
  });
});

describe("orders", () => {
  it("places an order, works out the total on the server, and refreshes the stock", async () => {
    const store = makeStore({});
    await store.dispatch(shopApi.endpoints.getProduct.initiate("lamp"));
    expect(shopApi.endpoints.getProduct.select("lamp")(store.getState()).data?.stock).toBe(8);

    const placed = await store.dispatch(shopApi.endpoints.placeOrder.initiate(order({ coupon: "welcome10" }))).unwrap();
    expect(placed).toMatchObject({ id: "SL-1001", status: "pending", coupon: "WELCOME10", customer: { mobile: "01123456789" } });
    expect(placed.summary).toEqual({ subtotal: 1300, discount: 130, delivery: 0, total: 1170, cashOnDelivery: true });
    await new Promise((r) => setTimeout(r, 50)); // let onQueryStarted and the refetch finish
    // The order is in the cache for the thank-you page, without another request
    expect(shopApi.endpoints.getOrder.select("SL-1001")(store.getState()).data?.id).toBe("SL-1001");
    expect(shopApi.endpoints.getProduct.select("lamp")(store.getState()).data?.stock).toBe(6);
  });

  it("returns field errors for a bad order", async () => {
    const store = makeStore({});
    const result = await store.dispatch(shopApi.endpoints.placeOrder.initiate(order({ customer: { fullName: "O", mobile: "123", email: "x" }, coupon: "NOPE" })));
    const problem = toProblem(result.error);
    expect(problem.message).toBe("Please check the highlighted fields.");
    // Like the real API, the coupon is checked against the coupons only once the form itself is valid
    expect(Object.keys(problem.fields).sort()).toEqual(["email", "fullName", "mobile"]);
  });

  it("refuses a coupon that can't be used on the coupon field", async () => {
    const store = makeStore({});
    const result = await store.dispatch(shopApi.endpoints.placeOrder.initiate(order({ coupon: "NOPE" })));
    expect(toProblem(result.error)).toEqual({ message: "This coupon doesn't exist.", fields: { coupon: "This coupon doesn't exist." } });
  });

  it("refuses more than the stock, and cash on delivery over 5,000 EGP", async () => {
    const store = makeStore({});
    const tooMany = await store.dispatch(shopApi.endpoints.placeOrder.initiate(order({ lines: [{ id: "headphones", qty: 1 }] })));
    expect(toProblem(tooMany.error).message).toMatch(/sold out/);
    const big = await store.dispatch(shopApi.endpoints.placeOrder.initiate(order({ lines: [{ id: "keyboard", qty: 4 }] })));
    expect(toProblem(big.error).fields.payment).toBeDefined();
  });

  it("turns network failures into a friendly message", async () => {
    server.use(http.get("*/api/orders/:id", () => HttpResponse.error()));
    const store = makeStore({});
    const { error } = await store.dispatch(shopApi.endpoints.getOrder.initiate("SL-1"));
    expect(toProblem(error).message).toMatch(/can't reach ShopLite/);
  });
});
