// The course project's acceptance tests: reviews, changing a password, and the admin's order filters.
// They fail until you build those features (see ../README.md). Don't change them; add your own tests beside them.
import request from "supertest";
import { app, bearer, login, orderFor, register, seed } from "./helpers.ts";
import { Order } from "../src/models/Order.ts";

describe("reviews", () => {
  it("lets each customer review a product once, and keeps the product's rating", async () => {
    await seed();
    const salma = await register("Salma Adel", "salma@example.com");
    const omar = await register("Omar Nabil", "omar@example.com");
    const first = await request(app).post("/api/products/lamp/reviews").set(bearer(salma)).send({ rating: 5, text: "Bright and warm." });
    expect(first.status).toBe(201);
    expect(first.body.review).toEqual({ id: expect.any(String), name: "Salma Adel", rating: 5, text: "Bright and warm.", createdAt: expect.any(String) });
    await request(app).post("/api/products/lamp/reviews").set(bearer(omar)).send({ rating: 2 });

    const again = await request(app).post("/api/products/lamp/reviews").set(bearer(salma)).send({ rating: 1 });
    expect(again.status).toBe(409);

    expect((await request(app).get("/api/products/lamp")).body.rating).toEqual({ average: 3.5, count: 2 });
    const list = await request(app).get("/api/products/lamp/reviews");
    expect(list.body.map((r: { name: string }) => r.name)).toEqual(["Omar Nabil", "Salma Adel"]); // newest first
  });

  it("needs a signed-in customer, a real product and 1 to 5 stars", async () => {
    const admin = await seed();
    const salma = await register("Salma", "salma@example.com");
    expect((await request(app).post("/api/products/lamp/reviews").send({ rating: 4 })).status).toBe(401);
    expect((await request(app).post("/api/products/lamp/reviews").set(bearer(admin)).send({ rating: 4 })).status).toBe(403);
    expect((await request(app).post("/api/products/sofa/reviews").set(bearer(salma)).send({ rating: 4 })).status).toBe(404);
    const bad = await request(app).post("/api/products/lamp/reviews").set(bearer(salma)).send({ rating: 6 });
    expect(bad.status).toBe(400);
    expect(bad.body.fields).toEqual({ rating: "Choose 1 to 5 stars" });
    expect((await request(app).get("/api/products/lamp")).body.rating).toEqual({ average: 0, count: 0 });
  });
});

describe("changing a password", () => {
  it("needs the current password, then only the new one works", async () => {
    const token = await register("Salma", "salma@example.com", "first-password");
    const wrong = await request(app).patch("/api/auth/password").set(bearer(token)).send({ current: "nope", next: "second-password" });
    expect(wrong.status).toBe(400);
    expect(wrong.body.fields).toEqual({ current: "That isn't your current password" });
    expect((await request(app).patch("/api/auth/password").send({ current: "first-password", next: "second-password" })).status).toBe(401);

    const ok = await request(app).patch("/api/auth/password").set(bearer(token)).send({ current: "first-password", next: "second-password" });
    expect(ok.status).toBe(204);
    await expect(login("salma@example.com", "first-password")).rejects.toThrow(/401/);
    expect(await login("salma@example.com", "second-password")).toEqual(expect.any(String));
  });
});

describe("the admin's order filters", () => {
  it("filters by status, the customer's email and dates", async () => {
    const admin = await seed();
    const place = (email: string | null) =>
      request(app).post("/api/orders").send(orderFor([{ id: "mouse", qty: 1 }], { customer: { fullName: "Salma Adel", mobile: "010 1234 5678", email } }));
    const a = await place("salma@example.com");
    await place("omar@example.com");
    await place(null);
    await request(app).patch(`/api/orders/${a.body.id}/status`).set(bearer(admin)).send({ status: "shipped" });
    // createdAt is immutable in Mongoose, so move the order back in time with the driver directly
    await Order.collection.updateOne({ number: a.body.id }, { $set: { createdAt: new Date("2026-11-15T10:00:00Z") } });

    const ids = async (query: string) => (await request(app).get(`/api/orders?${query}`).set(bearer(admin))).body.map((o: { id: string }) => o.id);
    expect(await ids("status=shipped")).toEqual([a.body.id]);
    expect(await ids("email=SALMA@example.com")).toEqual([a.body.id]);
    expect(await ids("from=2026-11-01&to=2026-11-15")).toEqual([a.body.id]); // "to" includes that whole day
    expect(await ids("to=2026-11-14")).toEqual([]);
    const bad = await request(app).get("/api/orders?from=someday").set(bearer(admin));
    expect(bad.status).toBe(400);
    expect(Object.keys(bad.body.fields)).toEqual(["from"]);
  });
});
