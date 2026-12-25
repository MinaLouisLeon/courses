import { beforeEach, describe, expect, it } from "vitest";
import request from "supertest";
import { createApp } from "./app.ts";
import { Coupon } from "./Coupon.ts";

const app = createApp();
const KEY = { "X-Api-Key": "dev-admin-key" };

beforeEach(async () => {
  await Coupon.init();
  await Coupon.create([
    { code: "WELCOME10", kind: "percent", value: 10 },
    { code: "SAVE200", kind: "amount", value: 200, minSubtotal: 1000 },
    { code: "EID2026", kind: "percent", value: 20, expiresAt: new Date("2026-04-01") },
  ]);
});

describe("Task 02: the coupons API", () => {
  it("lists coupons for staff, sorted by code, and refuses without the key", async () => {
    expect((await request(app).get("/api/coupons")).status).toBe(401);
    const res = await request(app).get("/api/coupons").set(KEY);
    expect(res.status).toBe(200);
    expect(res.body.map((c: { code: string }) => c.code)).toEqual(["EID2026", "SAVE200", "WELCOME10"]);
  });

  it("checks a code for a subtotal, for anyone", async () => {
    expect((await request(app).get("/api/coupons/welcome10/check?subtotal=1055")).body).toEqual({ code: "WELCOME10", discount: 106 });
    expect((await request(app).get("/api/coupons/SAVE200/check?subtotal=500")).body).toEqual({ code: "SAVE200", discount: 0 });
  });

  it("404s for unknown or expired codes, and 400s for a bad subtotal", async () => {
    for (const code of ["NOPE", "EID2026"]) {
      const res = await request(app).get(`/api/coupons/${code}/check?subtotal=100`);
      expect(res.status).toBe(404);
      expect(res.body.message).toBe("This coupon doesn't exist or has expired.");
    }
    expect((await request(app).get("/api/coupons/WELCOME10/check?subtotal=-1")).status).toBe(400);
  });

  it("creates coupons: 201, 400 from the model's validators, 409 for a duplicate", async () => {
    const created = await request(app).post("/api/coupons").set(KEY).send({ code: "freeship", kind: "amount", value: 85 });
    expect(created.status).toBe(201);
    expect(created.body).toMatchObject({ code: "FREESHIP", active: true });
    expect(created.headers.location).toBe("/api/coupons/FREESHIP");
    const bad = await request(app).post("/api/coupons").set(KEY).send({ code: "X", kind: "percent", value: 95 });
    expect(bad.status).toBe(400);
    expect(Object.keys(bad.body.fields).sort()).toEqual(["code", "value"]);
    expect((await request(app).post("/api/coupons").set(KEY).send({ code: "welcome10", kind: "percent", value: 5 })).status).toBe(409);
  });

  it("updates with validation, and deletes", async () => {
    const off = await request(app).patch("/api/coupons/welcome10").set(KEY).send({ active: false });
    expect(off.body.active).toBe(false);
    expect((await request(app).get("/api/coupons/WELCOME10/check?subtotal=100")).status).toBe(404);
    expect((await request(app).patch("/api/coupons/SAVE200").set(KEY).send({ minSubtotal: -5 })).status).toBe(400);
    expect((await request(app).patch("/api/coupons/NOPE").set(KEY).send({ active: false })).status).toBe(404);
    expect((await request(app).delete("/api/coupons/SAVE200").set(KEY)).status).toBe(204);
    expect((await request(app).delete("/api/coupons/SAVE200").set(KEY)).status).toBe(404);
  });
});
