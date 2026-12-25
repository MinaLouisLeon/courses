import { beforeEach, describe, expect, it } from "vitest";
import request from "supertest";
import { createApp } from "./app.ts";
import { Order } from "./Order.ts";
import { Product } from "../../src/models/Product.ts";
import { seedProducts } from "../../src/seed.ts";

const app = createApp();
const customer = { fullName: "Salma Adel", mobile: "010 1234 5678" };
const order = (lines: { productId: string; qty: number }[], governorate = "Gharbia") => ({ lines, customer, governorate });
const stockOf = async (slug: string) => (await Product.findOne({ slug }))!.stock;

beforeEach(async () => {
  await seedProducts();
  await Order.init();
});

describe("Homework three: orders in MongoDB", () => {
  it("places an order: prices from the database, a summary, a number, and lower stock", async () => {
    const res = await request(app).post("/api/orders").send(order([{ productId: "lamp", qty: 2 }, { productId: "mouse", qty: 1 }]));
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({
      number: "SL-1001",
      status: "pending",
      lines: [
        { productId: "lamp", name: "Arc LED desk lamp", price: 650, qty: 2 },
        { productId: "mouse", name: "Glide M2 wireless mouse", price: 350, qty: 1 },
      ],
      subtotal: 1650,
      delivery: 0,
      total: 1650,
    });
    expect(res.body.id).toMatch(/^[0-9a-f]{24}$/);
    expect(res.headers.location).toBe(`/api/orders/${res.body.id}`);
    expect(await stockOf("lamp")).toBe(6);
    expect(await stockOf("mouse")).toBe(41);
    const second = await request(app).post("/api/orders").send(order([{ productId: "hub", qty: 1 }], "Cairo"));
    expect(second.body).toMatchObject({ number: "SL-1002", subtotal: 900, delivery: 60, total: 960 });
  });

  it("refuses unknown products and invalid orders with 400", async () => {
    const unknown = await request(app).post("/api/orders").send(order([{ productId: "sofa", qty: 1 }]));
    expect(unknown.status).toBe(400);
    expect(unknown.body.message).toBe('There\'s no product with the id "sofa".');
    const invalid = await request(app).post("/api/orders").send({ lines: [], customer: { fullName: "" }, governorate: "Atlantis" });
    expect(invalid.status).toBe(400);
    expect(Object.keys(invalid.body.fields)).toEqual(expect.arrayContaining(["lines", "governorate"]));
  });

  it("answers 409 when there isn't enough stock, and changes nothing", async () => {
    const res = await request(app).post("/api/orders").send(order([{ productId: "mouse", qty: 2 }, { productId: "headphones", qty: 1 }]));
    expect(res.status).toBe(409);
    expect(res.body.message).toBe("Calm H5 noise-cancelling headphones: only 0 left.");
    expect(await stockOf("mouse")).toBe(42); // the mouse's stock was put back
    expect(await Order.countDocuments()).toBe(0);
  });

  it("never sells more than the stock, even with orders at the same moment", async () => {
    // 8 lamps in stock; 5 customers order 2 at once: exactly 4 orders succeed
    const results = await Promise.all(Array.from({ length: 5 }, () => request(app).post("/api/orders").send(order([{ productId: "lamp", qty: 2 }]))));
    expect(results.filter((r) => r.status === 201)).toHaveLength(4);
    expect(results.filter((r) => r.status === 409)).toHaveLength(1);
    expect(await stockOf("lamp")).toBe(0);
  });

  it("finds an order by id: 400 for a malformed id, 404 for an unknown one", async () => {
    const placed = await request(app).post("/api/orders").send(order([{ productId: "hub", qty: 1 }]));
    expect((await request(app).get(`/api/orders/${placed.body.id}`)).body.number).toBe("SL-1001");
    expect((await request(app).get("/api/orders/not-an-id")).status).toBe(400);
    expect((await request(app).get("/api/orders/6b2d5ac97cf4630f1ded51ab")).status).toBe(404);
  });
});
