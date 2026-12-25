// supertest sends real HTTP requests to the app, without opening a port.
import { describe, expect, it } from "vitest";
import request from "supertest";
import { createApp } from "./app.ts";
import { loadProducts } from "./products.ts";

const app = createApp(await loadProducts());

describe("ShopLite API, session 1", () => {
  it("reports its health", async () => {
    const res = await request(app).get("/api/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
  });

  it("lists products, filtered by category in any case", async () => {
    const all = await request(app).get("/api/products");
    expect(all.status).toBe(200);
    expect(all.headers["content-type"]).toMatch(/application\/json/);
    expect(all.body).toHaveLength(6);
    const audio = await request(app).get("/api/products?category=audio");
    expect(audio.body.map((p: { id: string }) => p.id)).toEqual(["headphones"]);
  });

  it("returns one product, or a JSON 404", async () => {
    expect((await request(app).get("/api/products/lamp")).body.name).toBe("Arc LED desk lamp");
    const missing = await request(app).get("/api/products/sofa");
    expect(missing.status).toBe(404);
    expect(missing.body.message).toMatch(/sofa/);
  });

  it("answers unknown routes with JSON, not HTML", async () => {
    const res = await request(app).delete("/api/products");
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ message: "Cannot DELETE /api/products" });
  });
});
