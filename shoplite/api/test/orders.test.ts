// Orders: the contract the React checkout uses, the business rules, and who may see what.
import request from "supertest";
import { app, bearer, orderFor, register, seed } from "./helpers.ts";
import { Product } from "../src/models/Product.ts";

let adminToken: string;
beforeEach(async () => {
  adminToken = await seed();
});
const stockOf = async (slug: string) => (await Product.findOne({ slug }))!.stock;

describe("placing orders", () => {
  it("[CHK-15] answers in the shop's Order shape, with the summary worked out on the server", async () => {
    const res = await request(app).post("/api/orders").send(orderFor([{ id: "mouse", qty: 2 }], { coupon: "welcome10" }));
    expect(res.status).toBe(201);
    expect(res.headers.location).toBe("/api/orders/SL-1001");
    expect(res.body).toEqual({
      id: "SL-1001",
      lines: [{ id: "mouse", qty: 2, name: "Glide M2 wireless mouse", price: 350 }],
      customer: { fullName: "Salma Adel", mobile: "01012345678", email: null },
      address: { governorate: "Gharbia", city: "Tanta", street: "5 El Bahr Street" },
      payment: "cod",
      coupon: "WELCOME10",
      summary: { subtotal: 700, discount: 70, delivery: 85, total: 715, cashOnDelivery: true },
      status: "pending",
      placedAt: expect.any(String),
    });
    expect(await stockOf("mouse")).toBe(40);
  });

  it("names the form's fields in validation errors (the coupon is checked against the database later)", async () => {
    const res = await request(app)
      .post("/api/orders")
      .send(orderFor([], { customer: { fullName: "S", mobile: "123", email: "x" }, address: { governorate: "Atlantis", city: "", street: "" }, payment: "cash", coupon: "HALF" }));
    expect(res.status).toBe(400);
    expect(Object.keys(res.body.fields).sort()).toEqual(["city", "email", "fullName", "governorate", "lines", "mobile", "payment", "street"]);
    expect(res.body.fields.mobile).toBe("Enter an Egyptian mobile number, for example 010 1234 5678.");
  });

  it("[CHK-14] [CHK-11] refuses sold-out products (409) and cash on delivery above 5,000 EGP (400)", async () => {
    const sold = await request(app).post("/api/orders").send(orderFor([{ id: "headphones", qty: 1 }]));
    expect(sold.status).toBe(409);
    expect(sold.body.message).toBe("Calm H5 noise-cancelling headphones has just sold out.");
    const big = await request(app).post("/api/orders").send(orderFor([{ id: "keyboard", qty: 4 }]));
    expect(big.status).toBe(400);
    expect(big.body.fields.payment).toBe("Pay by card for this order.");
    expect(await stockOf("keyboard")).toBe(15);
  });
});

describe("stock", () => {
  it("[CHK-14] takes nothing when one line of the order has sold out", async () => {
    const res = await request(app).post("/api/orders").send(orderFor([{ id: "mouse", qty: 2 }, { id: "headphones", qty: 1 }]));
    expect(res.status).toBe(409);
    expect(await stockOf("mouse")).toBe(42); // the mice taken for the first line were given back
  });
});

describe("who may see orders", () => {
  it("customers see their own orders; others get a 404", async () => {
    const salma = await register("Salma", "salma@example.com");
    const omar = await register("Omar", "omar@example.com");
    await request(app).post("/api/orders").set(bearer(salma)).send(orderFor([{ id: "lamp", qty: 1 }]));
    await request(app).post("/api/orders").send(orderFor([{ id: "hub", qty: 1 }])); // a guest
    expect((await request(app).get("/api/orders/mine").set(bearer(salma))).body.map((o: { id: string }) => o.id)).toEqual(["SL-1001"]);
    expect((await request(app).get("/api/orders/SL-1001").set(bearer(salma))).status).toBe(200);
    expect((await request(app).get("/api/orders/SL-1001").set(bearer(omar))).status).toBe(404);
    expect((await request(app).get("/api/orders/SL-1001")).status).toBe(401);
  });

  it("admins list every order and change their status", async () => {
    await request(app).post("/api/orders").send(orderFor([{ id: "lamp", qty: 1 }]));
    await request(app).post("/api/orders").send(orderFor([{ id: "hub", qty: 1 }]));
    const all = await request(app).get("/api/orders?limit=1").set(bearer(adminToken));
    expect(all.body).toHaveLength(1);
    expect(all.headers["x-total-count"]).toBe("2");
    const packed = await request(app).patch("/api/orders/SL-1001/status").set(bearer(adminToken)).send({ status: "packed" });
    expect(packed.body.status).toBe("packed");
    expect((await request(app).get("/api/orders?status=packed").set(bearer(adminToken))).body.map((o: { id: string }) => o.id)).toEqual(["SL-1001"]);
    const customer = await register("Nour", "nour@example.com");
    expect((await request(app).get("/api/orders").set(bearer(customer))).status).toBe(403);
  });

  it("stores contact messages", async () => {
    expect((await request(app).post("/api/messages").send({ name: "Hana", email: "hana@example.com", message: "Do you sell laptop stands?" })).status).toBe(201);
    expect((await request(app).post("/api/messages").send({ name: "", email: "x", message: "short" })).status).toBe(400);
  });
});
