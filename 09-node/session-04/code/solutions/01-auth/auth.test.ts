import express from "express";
import request from "supertest";
import { createTokens } from "../../src/services/tokens.ts";
import { errorHandler } from "../../src/middleware/errors.ts";
import { authenticate, requireAuth, requireOwnerOrRole, requireRole } from "./auth.ts";

const tokens = createTokens({ secret: "a-test-secret-that-is-32-characters-long", expiresIn: "1h" });
const app = express();
app.use(authenticate(tokens));
app.get("/public", (req, res) => res.json({ user: req.user ?? null }));
app.get("/me", requireAuth, (req, res) => res.json(req.user));
app.get("/admin", requireAuth, requireRole("admin"), (_req, res) => res.json({ ok: true }));
// owners of /users/:id and admins only
app.get("/users/:id/orders", requireAuth, requireOwnerOrRole((req) => String(req.params.id), "admin"), (req, res) => res.json({ for: req.params.id }));
app.use(errorHandler);

const as = async (id: string, role: "customer" | "admin") => ({ Authorization: `Bearer ${await tokens.sign({ id, role })}` });

describe("Task 01: authentication and authorization middleware", () => {
  it("authenticate: no header is a guest; a valid token sets req.user", async () => {
    expect((await request(app).get("/public")).body).toEqual({ user: null });
    expect((await request(app).get("/public").set(await as("u1", "customer"))).body).toEqual({ user: { id: "u1", role: "customer" } });
  });

  it("authenticate: a bad token or another scheme is 401 with WWW-Authenticate", async () => {
    for (const header of ["Bearer nope", "Basic dXNlcjpwYXNz", "Bearer"]) {
      const res = await request(app).get("/public").set("Authorization", header);
      expect(res.status).toBe(401);
      expect(res.headers["www-authenticate"]).toMatch(/^Bearer/);
      expect(res.body.message).toBe("Your session has expired. Please sign in again.");
    }
  });

  it("requireAuth: 401 for guests", async () => {
    const res = await request(app).get("/me");
    expect(res.status).toBe(401);
    expect(res.body.message).toBe("Please sign in.");
    expect((await request(app).get("/me").set(await as("u1", "customer"))).body.id).toBe("u1");
  });

  it("requireRole: 403 for the wrong role", async () => {
    const res = await request(app).get("/admin").set(await as("u1", "customer"));
    expect(res.status).toBe(403);
    expect(res.body.message).toBe("You don't have permission to do that.");
    expect((await request(app).get("/admin").set(await as("a1", "admin"))).status).toBe(200);
  });

  it("requireOwnerOrRole: the owner or the role may pass; others get 403", async () => {
    expect((await request(app).get("/users/u1/orders").set(await as("u1", "customer"))).status).toBe(200);
    expect((await request(app).get("/users/u1/orders").set(await as("a1", "admin"))).status).toBe(200);
    expect((await request(app).get("/users/u1/orders").set(await as("u2", "customer"))).status).toBe(403);
  });
});
