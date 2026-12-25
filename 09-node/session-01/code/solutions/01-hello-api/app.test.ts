import { describe, expect, it } from "vitest";
import request from "supertest";
import { app } from "./app.ts";

describe("Task 01: hello API", () => {
  it("GET /api/hello greets ShopLite", async () => {
    const res = await request(app).get("/api/hello");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ message: "Hello, ShopLite!" });
  });

  it("GET /api/hello/:name greets a person by name", async () => {
    expect((await request(app).get("/api/hello/Salma")).body).toEqual({ message: "Hello, Salma!" });
    expect((await request(app).get("/api/hello/omar%20fathy")).body).toEqual({ message: "Hello, omar fathy!" });
  });

  it("GET /api/hello?lang=ar answers in Arabic", async () => {
    expect((await request(app).get("/api/hello?lang=ar")).body).toEqual({ message: "أهلاً، ShopLite!" });
    expect((await request(app).get("/api/hello/Salma?lang=ar")).body).toEqual({ message: "أهلاً، Salma!" });
  });

  it("GET /api/time returns the current time as an ISO string", async () => {
    const res = await request(app).get("/api/time");
    expect(res.status).toBe(200);
    expect(Math.abs(Date.parse(res.body.now) - Date.now())).toBeLessThan(5000);
  });

  it("answers anything else with a JSON 404", async () => {
    const res = await request(app).post("/api/hello");
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ message: "Cannot POST /api/hello" });
  });
});
