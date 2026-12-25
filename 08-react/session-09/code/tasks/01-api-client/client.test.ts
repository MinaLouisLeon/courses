import { http, HttpResponse } from "msw";
import { afterEach, describe, expect, it } from "vitest";
import { server } from "../../src/mocks/server.ts";
import { ApiError, apiFetch, setAuthToken } from "./client.ts";

afterEach(() => setAuthToken(null));

/** Records the last request a handler received. */
function capture(method: "get" | "post" | "put" | "delete", path: string, response: () => Response) {
  const seen: { request?: Request; body?: unknown } = {};
  server.use(
    http[method](`*/api${path}`, async ({ request }) => {
      seen.request = request.clone();
      seen.body = request.method === "GET" ? undefined : await request.json().catch(() => undefined);
      return response();
    }),
  );
  return seen;
}

describe("apiFetch", () => {
  it("GETs JSON from /api, with an Accept header", async () => {
    const seen = capture("get", "/products", () => HttpResponse.json([{ id: "lamp" }]));
    await expect(apiFetch("/products")).resolves.toEqual([{ id: "lamp" }]);
    expect(new URL(seen.request!.url).pathname).toBe("/api/products");
    expect(seen.request!.headers.get("Accept")).toBe("application/json");
  });

  it("adds the query string, skipping empty values", async () => {
    const seen = capture("get", "/products", () => HttpResponse.json([]));
    await apiFetch("/products", { query: { q: "usb hub", page: 2, empty: "", missing: undefined } });
    expect(new URL(seen.request!.url).search).toBe("?q=usb+hub&page=2");
  });

  it("sends a JSON body with the method, and the token when there is one", async () => {
    setAuthToken("abc123");
    const seen = capture("put", "/products/lamp", () => HttpResponse.json({ id: "lamp" }));
    await apiFetch("/products/lamp", { method: "PUT", body: { price: 600 } });
    expect(seen.request!.method).toBe("PUT");
    expect(seen.request!.headers.get("Content-Type")).toBe("application/json");
    expect(seen.request!.headers.get("Authorization")).toBe("Bearer abc123");
    expect(seen.body).toEqual({ price: 600 });
  });

  it("sends no Authorization header when signed out", async () => {
    const seen = capture("get", "/products", () => HttpResponse.json([]));
    await apiFetch("/products");
    expect(seen.request!.headers.has("Authorization")).toBe(false);
  });

  it("throws an ApiError with the status and the server's message", async () => {
    capture("get", "/products/sofa", () => HttpResponse.json({ message: "Product not found." }, { status: 404 }));
    const error = await apiFetch("/products/sofa").catch((e: unknown) => e);
    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ status: 404, message: "Product not found." });
  });

  it("keeps the field errors of a 422 response, and has a fallback message", async () => {
    capture("post", "/products", () => HttpResponse.json({ message: "Fix it.", errors: { price: "Too low." } }, { status: 422 }));
    await expect(apiFetch("/products", { method: "POST", body: {} })).rejects.toMatchObject({ status: 422, fieldErrors: { price: "Too low." } });
    capture("get", "/orders", () => new HttpResponse("oops", { status: 500 }));
    await expect(apiFetch("/orders")).rejects.toMatchObject({ status: 500, message: "Request failed (500)" });
  });

  it("returns undefined for 204 No Content", async () => {
    capture("delete", "/products/lamp", () => new HttpResponse(null, { status: 204 }));
    await expect(apiFetch("/products/lamp", { method: "DELETE" })).resolves.toBeUndefined();
  });

  it("turns a network failure into ApiError 0", async () => {
    server.use(http.get("*/api/orders", () => HttpResponse.error()));
    await expect(apiFetch("/orders")).rejects.toMatchObject({ status: 0, message: "Network error: check your connection." });
  });
});
