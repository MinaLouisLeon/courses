// Task 02, solution: tests that catch every mutant.
import request from "supertest";
import { app, as } from "./app.ts";
import { MAX_ITEMS, Wishlist } from "./wishlist.ts";
import { seedProducts } from "../../src/seed.ts";

beforeEach(async () => {
  await seedProducts();
});

describe("wishlist API", () => {
  it("answers 401 to guests", async () => {
    expect((await request(app).get("/api/wishlist")).status).toBe(401);
    expect((await request(app).put("/api/wishlist/lamp")).status).toBe(401);
  });

  it("starts empty for a new customer", async () => {
    const res = await request(app).get("/api/wishlist").set(await as("u1"));
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it("adds products in order, and doesn't add one twice", async () => {
    const me = await as("u1");
    await request(app).put("/api/wishlist/lamp").set(me);
    await request(app).put("/api/wishlist/hub").set(me);
    const again = await request(app).put("/api/wishlist/lamp").set(me);
    expect(again.status).toBe(200);
    expect(again.body).toEqual(["lamp", "hub"]);
    expect((await request(app).get("/api/wishlist").set(me)).body).toEqual(["lamp", "hub"]);
  });

  it("keeps each customer's list separate", async () => {
    await request(app).put("/api/wishlist/lamp").set(await as("u1"));
    expect((await request(app).get("/api/wishlist").set(await as("u2"))).body).toEqual([]);
  });

  it("answers 404 for a product that doesn't exist", async () => {
    const res = await request(app).put("/api/wishlist/sofa").set(await as("u1"));
    expect(res.status).toBe(404);
    expect((await request(app).get("/api/wishlist").set(await as("u1"))).body).toEqual([]);
  });

  it("removes a product: 204, and it's gone", async () => {
    const me = await as("u1");
    await request(app).put("/api/wishlist/lamp").set(me);
    await request(app).put("/api/wishlist/hub").set(me);
    expect((await request(app).delete("/api/wishlist/lamp").set(me)).status).toBe(204);
    expect((await request(app).get("/api/wishlist").set(me)).body).toEqual(["hub"]);
  });

  it("refuses more than 50 products with 409", async () => {
    await Wishlist.create({ user: "u1", products: Array.from({ length: MAX_ITEMS }, (_, i) => `p${i}`) });
    const res = await request(app).put("/api/wishlist/lamp").set(await as("u1"));
    expect(res.status).toBe(409);
    // exactly 50 is still allowed: one fewer, and the add works
    await Wishlist.updateOne({ user: "u1" }, { $pop: { products: 1 } });
    expect((await request(app).put("/api/wishlist/lamp").set(await as("u1"))).status).toBe(200);
  });
});
