import { describe, expect, it } from "vitest";
import request from "supertest";
import { createApp } from "./app.ts";

const logged: unknown[] = [];
const dev = createApp({ production: false, log: (e) => logged.push(e) });
const prod = createApp({ production: true, log: () => {} });

describe("Task 02: error handling", () => {
  it("HttpError: its status and message, with empty fields", async () => {
    const res = await request(dev).get("/api/products/sofa");
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ message: 'There\'s no product with the id "sofa".', fields: {} });
  });

  it("HttpError with fields, thrown in an async handler", async () => {
    const res = await request(dev).post("/api/orders").send({ productId: "headphones", qty: 1 });
    expect(res.status).toBe(409);
    expect(res.body).toEqual({ message: "Calm H5 headphones have just sold out.", fields: { productId: "Sold out" } });
  });

  it("a ZodError: 400 with one message per field", async () => {
    const res = await request(dev).post("/api/orders").send({ qty: 9 });
    expect(res.status).toBe(400);
    expect(res.body.message).toBe("Please check the highlighted fields.");
    expect(Object.keys(res.body.fields).sort()).toEqual(["productId", "qty"]);
    expect(typeof res.body.fields.qty).toBe("string");
  });

  it("invalid JSON: 400", async () => {
    const res = await request(dev).post("/api/orders").set("Content-Type", "application/json").send("{oops");
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ message: "The request body isn't valid JSON.", fields: {} });
  });

  it("a bug: 500, logged; the details only outside production", async () => {
    logged.length = 0;
    const res = await request(dev).get("/api/bug");
    expect(res.status).toBe(500);
    expect(res.body.message).toMatch(/Cannot read properties of undefined/);
    expect(logged).toHaveLength(1);
    const hidden = await request(prod).get("/api/bug");
    expect(hidden.status).toBe(500);
    expect(hidden.body).toEqual({ message: "Something went wrong on our side.", fields: {} });
  });

  it("client errors aren't logged as bugs", async () => {
    logged.length = 0;
    await request(dev).get("/api/products/sofa");
    expect(logged).toHaveLength(0);
  });

  it("unknown routes: a JSON 404", async () => {
    const res = await request(dev).delete("/api/products");
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ message: "Cannot DELETE /api/products", fields: {} });
  });
});
