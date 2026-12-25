import { beforeEach, describe, expect, it } from "vitest";
import request from "supertest";
import { createApp } from "./app.ts";
import { seedProducts } from "./seed.ts";
import { Product } from "./models/Product.ts";

const app = createApp({ log: () => {} });
const KEY = { "X-Api-Key": "dev-admin-key" };
const lampMini = { id: "lamp-mini", name: "Arc mini lamp", category: "Accessories", price: 450, short: "A small lamp." };
const ids = (body: { id: string }[]) => body.map((p) => p.id);

beforeEach(async () => {
  await seedProducts();
});

describe("reading products from MongoDB", () => {
  it("lists them in the shape the shop expects: id, no _id or __v", async () => {
    const res = await request(app).get("/api/products");
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(6);
    expect(res.body[0]).toMatchObject({ id: "mouse", name: "Glide M2 wireless mouse", price: 350, onSale: false });
    expect(res.body[0]).not.toHaveProperty("_id");
    expect(res.body[0]).not.toHaveProperty("__v");
    expect(res.body[0].specs.Weight).toBe("68 g");
  });

  it("filters, searches, sorts and pages in the database", async () => {
    expect(ids((await request(app).get("/api/products?category=ACCESSORIES&sort=-price")).body)).toEqual(["hub", "lamp"]);
    expect(ids((await request(app).get("/api/products?q=usb-c")).body)).toEqual(["keyboard", "hub"]);
    expect(ids((await request(app).get("/api/products?minPrice=900&maxPrice=1500&sort=price")).body)).toEqual(["hub", "backpack", "keyboard"]);
    expect(ids((await request(app).get("/api/products?inStock=false")).body)).toEqual(["headphones"]);
    const page = await request(app).get("/api/products?sort=price&limit=2&page=3");
    expect(ids(page.body)).toEqual(["keyboard", "headphones"]);
    expect(page.headers["x-total-count"]).toBe("6");
  });

  it("treats regex characters in a search as text", async () => {
    const res = await request(app).get("/api/products?q=.*");
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it("finds one by id, or 404", async () => {
    expect((await request(app).get("/api/products/lamp")).body.was).toBe(750);
    expect((await request(app).get("/api/products/sofa")).status).toBe(404);
  });

  it("counts the categories with an aggregation", async () => {
    expect((await request(app).get("/api/categories")).body).toEqual([
      { name: "Accessories", count: 2 },
      { name: "Audio", count: 1 },
      { name: "Bags", count: 1 },
      { name: "Keyboards and mice", count: 2 },
    ]);
  });
});

describe("changing products", () => {
  it("creates one with defaults and timestamps", async () => {
    const res = await request(app).post("/api/products").set(KEY).send(lampMini);
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ id: "lamp-mini", stock: 0, was: null, specs: {} });
    expect(Date.parse(res.body.createdAt)).not.toBeNaN();
    expect(await Product.countDocuments()).toBe(7);
  });

  it("turns Mongoose validation errors into 400 with fields", async () => {
    const res = await request(app).post("/api/products").set(KEY).send({ ...lampMini, price: 0, name: "Ab" });
    expect(res.status).toBe(400);
    expect(Object.keys(res.body.fields).sort()).toEqual(["name", "price"]);
    expect(res.body.fields.price).toBe("The price must be at least 1 EGP");
  });

  it("turns a duplicate id (E11000) into 409", async () => {
    const res = await request(app).post("/api/products").set(KEY).send({ ...lampMini, id: "lamp" });
    expect(res.status).toBe(409);
    expect(res.body).toEqual({ message: "That id is already used.", fields: { id: "Already used" } });
  });

  it("updates with every validator, including rules across fields", async () => {
    const ok = await request(app).patch("/api/products/lamp").set(KEY).send({ price: 600 });
    expect(ok.body).toMatchObject({ price: 600, was: 750, onSale: true });
    const bad = await request(app).patch("/api/products/lamp").set(KEY).send({ price: 800 }); // now more than was (750)
    expect(bad.status).toBe(400);
    expect(bad.body.fields.was).toBe("The old price must be more than the price");
  });

  it("deletes, then 404s", async () => {
    expect((await request(app).delete("/api/products/hub").set(KEY)).status).toBe(204);
    expect((await request(app).delete("/api/products/hub").set(KEY)).status).toBe(404);
    expect(await Product.countDocuments()).toBe(5);
  });

  it("reports the database in the health check", async () => {
    expect((await request(app).get("/api/health")).body).toEqual({ status: "ok", db: "up" });
  });
});
