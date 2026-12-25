import { beforeEach, describe, expect, it } from "vitest";
import request from "supertest";
import { createApp } from "./app.ts";

let app: ReturnType<typeof createApp>;
beforeEach(() => {
  app = createApp(); // fresh reviews for every test
});

const review = { name: "Salma", stars: 5, text: "Warm light, and the USB port is handy." };

describe("Homework two: product reviews", () => {
  it("lists a product's reviews, newest first", async () => {
    const res = await request(app).get("/api/products/lamp/reviews");
    expect(res.status).toBe(200);
    expect(res.body.map((r: { id: number }) => r.id)).toEqual([2, 1]);
  });

  it("sorts by stars and limits", async () => {
    const res = await request(app).get("/api/products/lamp/reviews?sort=stars&limit=1");
    expect(res.body).toHaveLength(1);
    expect(res.body[0].stars).toBe(5);
  });

  it("adds a review: 201, with an id and a date", async () => {
    const res = await request(app).post("/api/products/hub/reviews").send(review);
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ ...review, productId: "hub", id: 3 });
    expect(Date.parse(res.body.createdAt)).not.toBeNaN();
    expect(res.headers.location).toBe("/api/products/hub/reviews/3");
    expect((await request(app).get("/api/products/hub/reviews")).body).toHaveLength(1);
  });

  it("validates the review: one message per field", async () => {
    const res = await request(app).post("/api/products/hub/reviews").send({ name: "", stars: 6, text: "short" });
    expect(res.status).toBe(400);
    expect(Object.keys(res.body.fields).sort()).toEqual(["name", "stars", "text"]);
  });

  it("rejects bad query values", async () => {
    const res = await request(app).get("/api/products/lamp/reviews?sort=random&limit=0");
    expect(res.status).toBe(400);
    expect(Object.keys(res.body.fields).sort()).toEqual(["limit", "sort"]);
  });

  it("404 for a product that doesn't exist, on every route", async () => {
    for (const res of [
      await request(app).get("/api/products/sofa/reviews"),
      await request(app).post("/api/products/sofa/reviews").send(review),
      await request(app).get("/api/products/sofa/rating"),
    ]) {
      expect(res.status).toBe(404);
      expect(res.body.message).toBe('There\'s no product with the id "sofa".');
    }
  });

  it("works out a product's rating", async () => {
    expect((await request(app).get("/api/products/lamp/rating")).body).toEqual({ productId: "lamp", average: 4.5, count: 2 });
    expect((await request(app).get("/api/products/mouse/rating")).body).toEqual({ productId: "mouse", average: null, count: 0 });
  });
});
