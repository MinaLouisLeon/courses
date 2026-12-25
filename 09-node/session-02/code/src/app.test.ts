import { beforeEach, describe, expect, it } from "vitest";
import request from "supertest";
import { createApp } from "./app.ts";
import { loadProducts } from "./products.ts";
import type { LogLine } from "./middleware/logger.ts";

const seed = await loadProducts();
const KEY = { "X-Api-Key": "dev-admin-key" };
let lines: LogLine[];
let app: ReturnType<typeof createApp>;

beforeEach(() => {
  lines = [];
  app = createApp(seed, { log: (l) => lines.push(l) }); // a fresh app and store for every test
});

const lamp = { id: "lamp-mini", name: "Arc mini lamp", category: "Accessories", price: 450, short: "A small lamp." };

describe("middleware", () => {
  it("gives each request an id, logs it and adds security headers", async () => {
    const res = await request(app).get("/api/health");
    expect(res.headers["x-request-id"]).toMatch(/^[0-9a-f-]{36}$/);
    expect(res.headers["x-content-type-options"]).toBe("nosniff"); // helmet
    expect(lines).toEqual([expect.objectContaining({ method: "GET", url: "/api/health", status: 200, id: res.headers["x-request-id"] })]);
  });

  it("keeps a valid X-Request-Id from a proxy", async () => {
    const res = await request(app).get("/api/health").set("X-Request-Id", "edge-123");
    expect(res.headers["x-request-id"]).toBe("edge-123");
  });

  it("allows the React dev server (CORS) and exposes the total header", async () => {
    const res = await request(app).get("/api/products").set("Origin", "http://localhost:5173");
    expect(res.headers["access-control-allow-origin"]).toBe("http://localhost:5173");
    expect(res.headers["access-control-expose-headers"]).toMatch(/X-Total-Count/);
  });

  it("serves static files from public/", async () => {
    const res = await request(app).get("/images/products/lamp-400.jpg");
    expect(res.status).toBe(200);
    expect(res.headers["content-type"]).toBe("image/jpeg");
  });
});

describe("routes, params and query strings", () => {
  it("filters, sorts and pages, with the total in a header", async () => {
    const res = await request(app).get("/api/products?category=accessories&sort=-price");
    expect(res.body.map((p: { id: string }) => p.id)).toEqual(["hub", "lamp"]);
    const page = await request(app).get("/api/products?sort=price&limit=2&page=2");
    expect(page.body.map((p: { id: string }) => p.id)).toEqual(["hub", "backpack"]);
    expect(page.headers["x-total-count"]).toBe("6");
    expect((await request(app).get("/api/products?inStock=false")).body.map((p: { id: string }) => p.id)).toEqual(["headphones"]);
  });

  it("rejects bad query values with one message per field", async () => {
    const res = await request(app).get("/api/products?maxPrice=cheap&sort=random&limit=500");
    expect(res.status).toBe(400);
    expect(Object.keys(res.body.fields).sort()).toEqual(["limit", "maxPrice", "sort"]);
    expect((await request(app).get("/api/products?minPrice=900&maxPrice=100")).body.fields.minPrice).toMatch(/more than/);
  });

  it("validates :id and answers 404 with JSON", async () => {
    expect((await request(app).get("/api/products/Lamp!")).status).toBe(400);
    const res = await request(app).get("/api/products/sofa");
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ message: 'There\'s no product with the id "sofa".', fields: {} });
  });
});

describe("changing the catalogue", () => {
  it("needs the API key", async () => {
    const res = await request(app).post("/api/products").send(lamp);
    expect(res.status).toBe(401);
  });

  it("creates, updates and deletes a product", async () => {
    const created = await request(app).post("/api/products").set(KEY).send(lamp);
    expect(created.status).toBe(201);
    expect(created.headers.location).toBe("/api/products/lamp-mini");
    expect(created.body).toMatchObject({ was: null, stock: 0, specs: {} }); // defaults filled in
    const patched = await request(app).patch("/api/products/lamp-mini").set(KEY).send({ price: 400 });
    expect(patched.body.price).toBe(400);
    expect((await request(app).delete("/api/products/lamp-mini").set(KEY)).status).toBe(204);
    expect((await request(app).get("/api/products/lamp-mini")).status).toBe(404);
  });

  it("validates bodies: bad fields 400, a duplicate id 409, unknown PATCH fields 400", async () => {
    const bad = await request(app).post("/api/products").set(KEY).send({ ...lamp, price: "450", name: "A" });
    expect(bad.status).toBe(400);
    expect(Object.keys(bad.body.fields).sort()).toEqual(["name", "price"]);
    expect((await request(app).post("/api/products").set(KEY).send({ ...lamp, id: "lamp" })).status).toBe(409);
    expect((await request(app).patch("/api/products/lamp").set(KEY).send({ colour: "red" })).status).toBe(400);
  });
});

describe("errors", () => {
  it("turns invalid JSON into a 400, not a crash", async () => {
    const res = await request(app).post("/api/products").set(KEY).set("Content-Type", "application/json").send('{"id": "x",');
    expect(res.status).toBe(400);
    expect(res.body.message).toBe("The request body isn't valid JSON.");
  });

  it("answers unknown routes with a JSON 404", async () => {
    const res = await request(app).get("/api/nothing");
    expect(res.status).toBe(404);
    expect(res.body.message).toBe("Cannot GET /api/nothing");
  });
});
