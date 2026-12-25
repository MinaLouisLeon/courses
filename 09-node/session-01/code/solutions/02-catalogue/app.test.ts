import { describe, expect, it } from "vitest";
import request from "supertest";
import { app } from "./app.ts";

const ids = (body: { id: string }[]) => body.map((p) => p.id);

describe("Task 02: the catalogue", () => {
  it("lists every product", async () => {
    const res = await request(app).get("/api/products");
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(6);
  });

  it("filters by category (any case) and by maximum price", async () => {
    expect(ids((await request(app).get("/api/products?category=accessories")).body)).toEqual(["hub", "lamp"]);
    expect(ids((await request(app).get("/api/products?maxPrice=900")).body)).toEqual(["mouse", "hub", "lamp"]);
    expect(ids((await request(app).get("/api/products?category=Accessories&maxPrice=700")).body)).toEqual(["lamp"]);
  });

  it("answers 400 when maxPrice isn't a number", async () => {
    const res = await request(app).get("/api/products?maxPrice=cheap");
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ message: "maxPrice must be a number" });
  });

  it("returns one product, or 404 with a message", async () => {
    expect((await request(app).get("/api/products/hub")).body.name).toBe("7-in-1 USB-C hub");
    const res = await request(app).get("/api/products/sofa");
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ message: 'There\'s no product with the id "sofa".' });
  });

  it("lists the categories with how many products each has, sorted by name", async () => {
    const res = await request(app).get("/api/categories");
    expect(res.body).toEqual([
      { name: "Accessories", count: 2 },
      { name: "Audio", count: 1 },
      { name: "Bags", count: 1 },
      { name: "Keyboards and mice", count: 2 },
    ]);
  });
});
