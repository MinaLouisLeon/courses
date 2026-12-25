import { describe, expect, it } from "vitest";
import express from "express";
import request from "supertest";
import { maintenance, requestTimer, requireJson } from "./middleware.ts";

function appWith(...middleware: express.RequestHandler[]) {
  const app = express();
  app.use(...middleware);
  app.all("/api/test", (_req, res) => res.json({ ok: true }));
  return app;
}

describe("Task 01: custom middleware", () => {
  it("requestTimer adds X-Response-Time in ms, and reports each request", async () => {
    const seen: string[] = [];
    const app = appWith(requestTimer((method, url, status) => seen.push(`${method} ${url} ${status}`)));
    const res = await request(app).get("/api/test?x=1");
    expect(res.headers["x-response-time"]).toMatch(/^\d+(\.\d+)?ms$/);
    expect(seen).toEqual(["GET /api/test?x=1 200"]);
  });

  it("requireJson lets JSON and bodiless requests through, and answers 415 otherwise", async () => {
    const app = appWith(requireJson);
    expect((await request(app).get("/api/test")).status).toBe(200);
    expect((await request(app).post("/api/test").send({ a: 1 })).status).toBe(200);
    expect((await request(app).delete("/api/test")).status).toBe(200);
    const res = await request(app).post("/api/test").set("Content-Type", "text/plain").send("hello");
    expect(res.status).toBe(415);
    expect(res.body).toEqual({ message: "Send JSON (Content-Type: application/json)." });
  });

  it("maintenance(on) answers 503 with Retry-After, except for GET /api/health", async () => {
    const app = express();
    app.use(maintenance({ on: true, retryAfter: 120 }));
    app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
    app.get("/api/test", (_req, res) => res.json({ ok: true }));
    const res = await request(app).get("/api/test");
    expect(res.status).toBe(503);
    expect(res.headers["retry-after"]).toBe("120");
    expect(res.body.message).toMatch(/maintenance/i);
    expect((await request(app).get("/api/health")).status).toBe(200);
  });

  it("maintenance(off) does nothing", async () => {
    const res = await request(appWith(maintenance({ on: false }))).get("/api/test");
    expect(res.status).toBe(200);
  });
});
