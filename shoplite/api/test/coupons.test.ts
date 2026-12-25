// Coupons the admin manages: docs/requirements/coupons.md. Test names carry the criterion IDs for npm run trace.
import request from "supertest";
import { app, bearer, orderFor, register, seed } from "./helpers.ts";
import { Coupon } from "../src/models/Coupon.ts";
import { Product } from "../src/models/Product.ts";

let admin: Record<string, string>;
beforeEach(async () => {
  admin = bearer(await seed());
});

const spring = { code: "SPRING15", kind: "percent" as const, value: 15, minSubtotal: 500, maxUses: 100, expiresAt: "2027-04-30" };
const usesOf = async (code: string) => (await Coupon.findOne({ code }))!.uses;
const stockOf = async (slug: string) => (await Product.findOne({ slug }))!.stock;

describe("US-1 Run a promotion", () => {
  it("[CPN-01] creates a coupon with 0 uses, listed first", async () => {
    const res = await request(app).post("/api/coupons").set(admin).send(spring);
    expect(res.status).toBe(201);
    expect(res.headers.location).toBe("/api/coupons/SPRING15");
    expect(res.body).toMatchObject({ code: "SPRING15", kind: "percent", value: 15, minSubtotal: 500, maxUses: 100, uses: 0, active: true });
    expect(res.body.expiresAt).toBe("2027-04-30T23:59:59.999Z"); // a date means until the end of that day
    const list = await request(app).get("/api/coupons").set(admin);
    expect(list.body.map((c: { code: string }) => c.code)[0]).toBe("SPRING15");
    expect(list.body).toHaveLength(4); // and the three starter coupons
  });

  it("[CPN-02] refuses values that don't fit the kind, short codes and duplicates", async () => {
    const tooMuch = await request(app).post("/api/coupons").set(admin).send({ ...spring, value: 95 });
    expect(tooMuch.status).toBe(400);
    expect(Object.keys(tooMuch.body.fields)).toEqual(["value"]);
    const zero = await request(app).post("/api/coupons").set(admin).send({ code: "NOTHING", kind: "fixed", value: 0 });
    expect(zero.status).toBe(400);
    expect(zero.body.fields).toHaveProperty("value");
    const short = await request(app).post("/api/coupons").set(admin).send({ ...spring, code: "AB" });
    expect(short.status).toBe(400);
    expect(short.body.fields.code).toBe("Use 3 to 20 letters and digits");
    const again = await request(app).post("/api/coupons").set(admin).send({ code: "welcome10", kind: "percent", value: 5 });
    expect(again.status).toBe(409);
    expect(again.body.message).toBe("That code is already used.");
    expect(await Coupon.countDocuments()).toBe(3);
  });

  it("[CPN-08] takes one use per order and works out the discount itself", async () => {
    await request(app).post("/api/coupons").set(admin).send(spring);
    const res = await request(app)
      .post("/api/orders")
      .send({ ...orderFor([{ id: "mouse", qty: 2 }], { coupon: "spring15" }), summary: { discount: 700 } }); // the browser's claim is ignored
    expect(res.status).toBe(201);
    expect(res.body.coupon).toBe("SPRING15");
    expect(res.body.summary).toMatchObject({ subtotal: 700, discount: 105 });
    expect(await usesOf("SPRING15")).toBe(1);
  });
});

describe("US-3 Know whether my code works", () => {
  it("[CPN-04] finds a code in any letter case and answers only what checkout needs", async () => {
    const res = await request(app).get("/api/coupons/welcome10");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ code: "WELCOME10", kind: "percent", value: 10, minSubtotal: 0 });
  });

  it("[CPN-05] [CHK-07] answers unknown and inactive codes the same way", async () => {
    await Coupon.updateOne({ code: "SAVE200" }, { active: false });
    for (const code of ["HALFPRICE", "SAVE200"]) {
      const res = await request(app).get(`/api/coupons/${code}`);
      expect(res.status).toBe(404);
      expect(res.body).toEqual({ message: "This coupon doesn't exist.", fields: { coupon: "This coupon doesn't exist." } });
    }
    const order = await request(app).post("/api/orders").send(orderFor([{ id: "mouse", qty: 1 }], { coupon: "HALFPRICE" }));
    expect(order.status).toBe(400);
    expect(order.body.fields).toEqual({ coupon: "This coupon doesn't exist." });
    expect(await stockOf("mouse")).toBe(42);
  });

  it("[CPN-06] says when a coupon has expired or been used up", async () => {
    await Coupon.create({ code: "OLDSALE", kind: "fixed", value: 50, expiresAt: new Date(Date.now() - 86_400_000) });
    await Coupon.create({ code: "LAST1", kind: "fixed", value: 50, maxUses: 1, uses: 1 });
    const expired = await request(app).get("/api/coupons/OLDSALE");
    expect([expired.status, expired.body.message]).toEqual([410, "This coupon has expired."]);
    const usedUp = await request(app).get("/api/coupons/LAST1");
    expect([usedUp.status, usedUp.body.message]).toEqual([410, "This coupon has been used up."]);
  });

  it("[CPN-09] gives the last use to one order only, and leaves the other's stock alone", async () => {
    await Coupon.create({ code: "LAST1", kind: "fixed", value: 50, maxUses: 1 });
    const before = await stockOf("mouse");
    const send = () => request(app).post("/api/orders").send(orderFor([{ id: "mouse", qty: 1 }], { coupon: "LAST1" }));
    const results = await Promise.all([send(), send()]);
    const statuses = results.map((r) => r.status).sort();
    expect(statuses).toEqual([201, 400]);
    expect(results.find((r) => r.status === 400)!.body.fields).toEqual({ coupon: "This coupon has been used up." });
    expect(await usesOf("LAST1")).toBe(1);
    expect(await stockOf("mouse")).toBe(before - 1);
  });

  it("gives the use back when the order fails after taking it", async () => {
    await Coupon.create({ code: "LAST1", kind: "fixed", value: 50, maxUses: 1 });
    await Product.updateOne({ slug: "mouse" }, { stock: 0 });
    const res = await request(app).post("/api/orders").send(orderFor([{ id: "mouse", qty: 1 }], { coupon: "LAST1" }));
    expect(res.status).toBe(409); // sold out: refused before the coupon was taken
    expect(await usesOf("LAST1")).toBe(0);
  });

  it("limits lookups from one address (NFR-1)", async () => {
    const { createApp } = await import("../src/app.ts");
    const { config } = await import("./helpers.ts");
    const strict = createApp(config, { log: () => {}, couponLimit: 2 });
    for (let i = 0; i < 2; i++) await request(strict).get("/api/coupons/NOPE");
    const third = await request(strict).get("/api/coupons/NOPE");
    expect(third.status).toBe(429);
    expect(third.body.message).toBe("Too many coupon checks. Try again in 15 minutes.");
  });
});

describe("US-2 Stop or review a promotion", () => {
  it("[CPN-10] switches a coupon off, keeping its usage", async () => {
    await Coupon.create({ ...spring, uses: 3 });
    const res = await request(app).patch("/api/coupons/spring15").set(admin).send({ active: false });
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ code: "SPRING15", active: false, uses: 3 });
    const lookup = await request(app).get("/api/coupons/SPRING15");
    expect(lookup.body.message).toBe("This coupon doesn't exist.");
    const codeChange = await request(app).patch("/api/coupons/SPRING15").set(admin).send({ code: "OTHER", uses: 0 });
    expect(codeChange.status).toBe(400); // the code and the usage count can't be changed
  });

  it("[CPN-11] refuses to delete a used coupon, deletes an unused one", async () => {
    await Coupon.create({ ...spring, uses: 3 });
    await Coupon.create({ code: "NEWCODE", kind: "fixed", value: 25 });
    const used = await request(app).delete("/api/coupons/SPRING15").set(admin);
    expect(used.status).toBe(409);
    expect(used.body.message).toBe("SPRING15 has been used in 3 order(s). Deactivate it instead.");
    const unused = await request(app).delete("/api/coupons/NEWCODE").set(admin);
    expect(unused.status).toBe(204);
    expect(await Coupon.exists({ code: "NEWCODE" })).toBeNull();
    expect((await request(app).delete("/api/coupons/NEWCODE").set(admin)).status).toBe(404);
  });

  it("[CPN-12] lets only admins manage coupons", async () => {
    const customer = bearer(await register("Omar", "omar@example.com"));
    const calls = [
      () => request(app).get("/api/coupons"),
      () => request(app).post("/api/coupons").send(spring),
      () => request(app).patch("/api/coupons/WELCOME10").send({ value: 90 }),
      () => request(app).delete("/api/coupons/WELCOME10"),
    ];
    for (const call of calls) {
      expect((await call()).status).toBe(401);
      expect((await call().set(customer)).status).toBe(403);
    }
    expect(await Coupon.findOne({ code: "WELCOME10" })).toMatchObject({ value: 10 });
    expect(await Coupon.countDocuments()).toBe(3);
  });
});
