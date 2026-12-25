// The whole ShopLite sign-in flow against the real app: register → login → use the token → what's forbidden.
import type { AddressInfo } from "node:net";
import { connect, disconnect } from "./connect.ts";
import { loadConfig } from "../src/config.ts";
import { createApp } from "../src/app.ts";
import { seedAdmin, seedProducts } from "../src/seed.ts";

await connect("shoplite_example_auth");
await seedProducts();
await seedAdmin("admin@shoplite.test", "shoplite-admin");
const app = createApp(loadConfig({ JWT_SECRET: "an-example-secret-that-is-32-chars-long" }), { log: () => {} });
const server = app.listen(0);
const base = `http://localhost:${(server.address() as AddressInfo).port}/api`;

async function call(method: string, path: string, { body, token }: { body?: unknown; token?: string } = {}) {
  const headers: Record<string, string> = {};
  if (body) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(base + path, { method, headers, body: body ? JSON.stringify(body) : undefined });
  const data = res.status === 204 ? null : await res.json();
  console.log(`${method.padEnd(5)} ${path.padEnd(20)} ${token ? "(token)" : "       "} → ${res.status}`, JSON.stringify(data).slice(0, 110));
  return data;
}

const email = `nour${Date.now()}@example.com`;
await call("POST", "/auth/register", { body: { name: "Nour", email, password: "pyramids-2026" } });
const { token } = await call("POST", "/auth/login", { body: { email, password: "pyramids-2026" } });
await call("POST", "/auth/login", { body: { email, password: "wrong-password" } });
await call("GET", "/auth/me");
await call("GET", "/auth/me", { token });
await call("DELETE", "/products/lamp", { token }); // a customer: 403
const admin = await call("POST", "/auth/login", { body: { email: "admin@shoplite.test", password: "shoplite-admin" } });
await call("PATCH", "/products/lamp", { token: admin.token, body: { stock: 12 } });
await call("GET", "/auth/me", { token: token.slice(0, -2) + "xx" }); // tampered: 401

server.close();
await disconnect();
