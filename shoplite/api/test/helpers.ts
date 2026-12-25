// Shared by the tests: an app with a test configuration, accounts, and sample orders.
import request from "supertest";
import { createApp } from "../src/app.ts";
import { loadConfig } from "../src/config.ts";
import { seedAdmin, seedCoupons, seedProducts } from "../src/seed.ts";

export const config = loadConfig({ NODE_ENV: "test", JWT_SECRET: "test-secret-that-is-at-least-32-characters-long" });
export const app = createApp(config, { log: () => {}, authLimit: 1000, couponLimit: 1000 });

export const ADMIN = { email: "admin@shoplite.test", password: "shoplite-admin" };

/** Seeds the products, the starter coupons and the admin, and returns an admin token. */
export async function seed() {
  await seedProducts();
  await seedCoupons();
  await seedAdmin(ADMIN.email, ADMIN.password);
  return login(ADMIN.email, ADMIN.password);
}

export async function login(email: string, password: string): Promise<string> {
  const res = await request(app).post("/api/auth/login").send({ email, password });
  if (res.status !== 200) throw new Error(`login failed: ${res.status} ${JSON.stringify(res.body)}`);
  return res.body.token;
}

export async function register(name: string, email: string, password = "a-good-password"): Promise<string> {
  const res = await request(app).post("/api/auth/register").send({ name, email, password });
  if (res.status !== 201) throw new Error(`register failed: ${res.status} ${JSON.stringify(res.body)}`);
  return res.body.token;
}

export const bearer = (token: string) => ({ Authorization: `Bearer ${token}` });

export const orderFor = (lines: { id: string; qty: number }[], change: Record<string, unknown> = {}) => ({
  lines,
  customer: { fullName: "Salma Adel", mobile: "010 1234 5678", email: null },
  address: { governorate: "Gharbia", city: "Tanta", street: "5 El Bahr Street" },
  payment: "cod",
  coupon: "",
  ...change,
});
