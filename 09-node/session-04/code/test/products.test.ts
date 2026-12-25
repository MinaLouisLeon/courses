// Products: public reads, admin-only changes.
import request from "supertest";
import { app, bearer, register, seed } from "./helpers.ts";

const lampMini = { id: "lamp-mini", name: "Arc mini lamp", category: "Accessories", price: 450, short: "A small lamp." };
let adminToken: string;

beforeEach(async () => {
  adminToken = await seed();
});

describe("products", () => {
  it("lists and filters products for everyone, in the shop's shape", async () => {
    const res = await request(app).get("/api/products?category=accessories&sort=-price");
    expect(res.status).toBe(200);
    expect(res.body.map((p: { id: string }) => p.id)).toEqual(["hub", "lamp"]);
    expect(res.headers["x-total-count"]).toBe("2");
    expect(res.body[0]).not.toHaveProperty("_id");
  });

  it("lets admins create, change and delete products", async () => {
    const created = await request(app).post("/api/products").set(bearer(adminToken)).send(lampMini);
    expect(created.status).toBe(201);
    expect((await request(app).patch("/api/products/lamp-mini").set(bearer(adminToken)).send({ stock: 12 })).body.stock).toBe(12);
    expect((await request(app).delete("/api/products/lamp-mini").set(bearer(adminToken))).status).toBe(204);
  });

  it("401 without a token, 403 for a customer", async () => {
    expect((await request(app).post("/api/products").send(lampMini)).status).toBe(401);
    const customer = await register("Omar", "omar@example.com");
    const res = await request(app).delete("/api/products/lamp").set(bearer(customer));
    expect(res.status).toBe(403);
    expect(res.body.message).toBe("You don't have permission to do that.");
  });
});

describe("the API around it", () => {
  it("serves its documentation", async () => {
    const spec = await request(app).get("/api/openapi.json");
    expect(spec.body.openapi).toBe("3.1.0");
    expect(Object.keys(spec.body.paths)).toContain("/api/orders/{id}");
    expect((await request(app).get("/api/docs/")).text).toMatch(/swagger-ui/);
  });

  it("reports its health and the database", async () => {
    expect((await request(app).get("/api/health")).body).toEqual({ status: "ok", db: "up" });
  });
});
