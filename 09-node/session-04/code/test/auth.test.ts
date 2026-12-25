// Accounts and tokens.
import request from "supertest";
import { decodeJwt } from "jose";
import { app, bearer, config, register, seed } from "./helpers.ts";
import { createTokens } from "../src/services/tokens.ts";
import { User } from "../src/models/User.ts";

describe("auth", () => {
  it("registers a customer: 201, a token, and no password in sight", async () => {
    const res = await request(app).post("/api/auth/register").send({ name: "Salma Adel", email: " Salma@Example.com ", password: "a-good-password" });
    expect(res.status).toBe(201);
    expect(res.body.user).toEqual({ id: expect.any(String), name: "Salma Adel", email: "salma@example.com", role: "customer", createdAt: expect.any(String), updatedAt: expect.any(String) });
    expect(JSON.stringify(res.body)).not.toMatch(/password/i);
    const stored = await User.findOne({ email: "salma@example.com" }).select("+passwordHash");
    expect(stored!.passwordHash).toMatch(/^\$argon2id\$/); // a hash, never the password
  });

  it("puts only the id, the role and the expiry in the token", async () => {
    const token = await register("Omar", "omar@example.com");
    const claims = decodeJwt(token); // anyone can read a JWT: never put secrets in it
    expect(Object.keys(claims).sort()).toEqual(["exp", "iat", "iss", "role", "sub"]);
    expect(claims.role).toBe("customer");
    expect(claims.exp! - claims.iat!).toBe(2 * 60 * 60);
  });

  it("refuses a short password, a bad email, and an email that's taken", async () => {
    const bad = await request(app).post("/api/auth/register").send({ name: "S", email: "nope", password: "short" });
    expect(bad.status).toBe(400);
    expect(Object.keys(bad.body.fields).sort()).toEqual(["email", "name", "password"]);
    await register("Salma", "salma@example.com");
    const taken = await request(app).post("/api/auth/register").send({ name: "Salma 2", email: "SALMA@example.com", password: "another-password" });
    expect(taken.status).toBe(409);
    expect(taken.body.fields).toEqual({ email: "Already used" });
  });

  it("signs in with the right password only, with the same message for unknown emails", async () => {
    await seed();
    const ok = await request(app).post("/api/auth/login").send({ email: "ADMIN@shoplite.test", password: "shoplite-admin" });
    expect(ok.status).toBe(200);
    expect(ok.body.user.role).toBe("admin");
    const wrong = await request(app).post("/api/auth/login").send({ email: "admin@shoplite.test", password: "guess" });
    const unknown = await request(app).post("/api/auth/login").send({ email: "nobody@shoplite.test", password: "guess" });
    expect(wrong.status).toBe(401);
    expect(unknown.body).toEqual(wrong.body);
  });

  it("answers /me with the user behind the token", async () => {
    const token = await register("Nour", "nour@example.com");
    const me = await request(app).get("/api/auth/me").set(bearer(token));
    expect(me.body.email).toBe("nour@example.com");
    expect((await request(app).get("/api/auth/me")).status).toBe(401);
  });

  it("rejects forged, tampered and expired tokens with 401", async () => {
    const token = await register("Karim", "karim@example.com");
    const [h, p, s] = token.split(".");
    const tampered = `${h}.${Buffer.from(JSON.stringify({ ...decodeJwt(token), role: "admin" })).toString("base64url")}.${s}`;
    const forged = await createTokens({ secret: "another-secret-that-is-32-characters-or-more", expiresIn: "1h" }).sign({ id: "x", role: "admin" });
    const expired = await createTokens({ secret: config.JWT_SECRET, expiresIn: "-1s" }).sign({ id: "x", role: "customer" });
    for (const t of [tampered, forged, expired, "not-a-token"]) {
      const res = await request(app).get("/api/auth/me").set(bearer(t));
      expect(res.status).toBe(401);
      expect(res.headers["www-authenticate"]).toMatch(/Bearer/);
    }
    expect(p).toBeDefined();
  });

  it("rate-limits sign-in attempts", async () => {
    const { createApp } = await import("../src/app.ts");
    const strict = createApp(config, { log: () => {}, authLimit: 3 });
    const tries = [];
    for (let i = 0; i < 4; i++) tries.push((await request(strict).post("/api/auth/login").send({ email: "x@y.z", password: "p" })).status);
    expect(tries).toEqual([401, 401, 401, 429]);
  });
});
