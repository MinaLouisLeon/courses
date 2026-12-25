import { describe, expect, it } from "vitest";
import request from "supertest";
import { app } from "./app.ts";

describe("Homework one: the delivery API", () => {
  it("lists the 27 governorates with their delivery days and fee", async () => {
    const res = await request(app).get("/api/governorates");
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(27);
    expect(res.body[0]).toEqual({ name: "Alexandria", days: "1–2", fee: 60 });
    expect(res.body.find((g: { name: string }) => g.name === "Gharbia")).toEqual({ name: "Gharbia", days: "3–5", fee: 85 });
  });

  it("works out the delivery for a governorate and subtotal", async () => {
    expect((await request(app).get("/api/delivery?governorate=Cairo&subtotal=900")).body).toEqual({
      governorate: "Cairo", subtotal: 900, fee: 60, days: "1–2", free: false,
    });
    expect((await request(app).get("/api/delivery?governorate=Aswan&subtotal=1000")).body).toEqual({
      governorate: "Aswan", subtotal: 1000, fee: 0, days: "3–5", free: true,
    });
  });

  it("treats a missing subtotal as 0", async () => {
    expect((await request(app).get("/api/delivery?governorate=Suez")).body.fee).toBe(85);
  });

  it("answers 400 for an unknown governorate or a bad subtotal", async () => {
    const unknown = await request(app).get("/api/delivery?governorate=Atlantis");
    expect(unknown.status).toBe(400);
    expect(unknown.body).toEqual({ message: "Unknown governorate: Atlantis" });
    const negative = await request(app).get("/api/delivery?governorate=Giza&subtotal=-5");
    expect(negative.status).toBe(400);
    expect(negative.body).toEqual({ message: "subtotal must be a whole number of pounds, 0 or more" });
    expect((await request(app).get("/api/delivery?governorate=Giza&subtotal=12.5")).status).toBe(400);
  });

  it("has a JSON 404 for everything else", async () => {
    const res = await request(app).get("/api/deliveries");
    expect(res.status).toBe(404);
    expect(res.body.message).toBe("Cannot GET /api/deliveries");
  });
});
