// Task 02: write the tests for the wishlist API (wishlist.ts). npm run task tasks/02-api-tests runs them on the real
// code (they must pass), then on 6 mutants, copies of wishlist.ts with one planted bug each: every mutant must make at
// least one of your tests fail. Replace each it.todo with a real test (and add more if a mutant survives).
import request from "supertest";
import { app, as } from "./app.ts";
import { seedProducts } from "../../src/seed.ts";

beforeEach(async () => {
  await seedProducts(); // the 6 ShopLite products
});

describe("wishlist API", () => {
  it("answers 401 to guests", async () => {
    expect((await request(app).get("/api/wishlist")).status).toBe(401); // a first test, as an example
  });

  it.todo("starts empty for a new customer");
  it.todo("adds products in order, and doesn't add one twice");
  it.todo("keeps each customer's list separate");
  it.todo("answers 404 for a product that doesn't exist");
  it.todo("removes a product: 204, and it's gone");
  it.todo("refuses more than 50 products with 409");

  void as; // (remove once you use it)
});
