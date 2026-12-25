// Testing the API client against a pretend server: MSW intercepts fetch, so the real request code runs.
import { describe, expect, it } from "@jest/globals";
import { http, HttpResponse } from "msw";
import { checkCoupon, fetchProducts, placeOrder } from "../../src/api/client.ts";
import { ApiError } from "../../src/api/errors.ts";
import { server } from "../../src/mocks/server.ts";

describe("API client", () => {
  it("loads the products", async () => {
    const products = await fetchProducts();
    expect(products).toHaveLength(6);
    expect(products[0]).toMatchObject({ id: "mouse", price: 350 });
  });
  it("throws an ApiError with the status and the server's message", async () => {
    await expect(checkCoupon("FREE")).rejects.toThrow("Unknown coupon");
    await expect(checkCoupon("FREE")).rejects.toBeInstanceOf(ApiError);
    await expect(checkCoupon("FREE")).rejects.toMatchObject({ status: 404 });
  });
  it("sends the order as JSON", async () => {
    let received: unknown;
    // server.use() adds a handler for this test only (test/setup.ts resets them after each test)
    server.use(
      http.post("*/api/orders", async ({ request }) => {
        received = await request.json();
        return HttpResponse.json({ orderId: "SL-1" }, { status: 201 });
      }),
    );
    await expect(placeOrder({ name: "Layla", phone: "01012345678", city: "Giza", items: [{ id: "lamp", qty: 1 }] })).resolves.toEqual({ orderId: "SL-1" });
    expect(received).toEqual({ name: "Layla", phone: "01012345678", city: "Giza", items: [{ id: "lamp", qty: 1 }] });
  });
  it("handles a server that's down", async () => {
    server.use(http.get("*/api/products", () => HttpResponse.json(null, { status: 503 })));
    await expect(fetchProducts()).rejects.toThrow("Request failed (503)");
  });
});
