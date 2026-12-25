// The mock API: the same contract the real back end (Course 09) will have. See docs/PLANNING.md.
import { delay, http, HttpResponse } from "msw";
import type { ProductInput } from "../api/types.ts";
import { validateProduct } from "../features/products/validation.ts";
import { db, latency, requests } from "./db.ts";

export const ADMIN = { email: "admin@shoplite.test", password: "shoplite", name: "Mina" };
const TOKEN = "mock-admin-token";

const count = (key: string) => {
  requests[key] = (requests[key] ?? 0) + 1;
};
const wait = () => delay(latency.ms);
const unauthorized = (request: Request) =>
  request.headers.get("Authorization") !== `Bearer ${TOKEN}`
    ? HttpResponse.json({ message: "Please sign in again." }, { status: 401 })
    : null;

export const handlers = [
  http.post("*/api/login", async ({ request }) => {
    count("POST /login");
    await wait();
    const { email, password } = (await request.json()) as { email?: string; password?: string };
    if (email?.trim().toLowerCase() !== ADMIN.email || password !== ADMIN.password) {
      return HttpResponse.json({ message: "Wrong email or password." }, { status: 401 });
    }
    return HttpResponse.json({ token: TOKEN, user: { email: ADMIN.email, name: ADMIN.name, role: "admin" } });
  }),

  http.get("*/api/products", async ({ request }) => {
    count("GET /products");
    await wait();
    const q = (new URL(request.url).searchParams.get("q") ?? "").trim().toLowerCase();
    return HttpResponse.json(db.products.filter((p) => p.name.toLowerCase().includes(q)));
  }),

  http.get("*/api/products/:id", async ({ params }) => {
    count("GET /products/:id");
    await wait();
    const product = db.products.find((p) => p.id === params.id);
    return product ? HttpResponse.json(product) : HttpResponse.json({ message: "Product not found." }, { status: 404 });
  }),

  http.post("*/api/products", async ({ request }) => {
    count("POST /products");
    await wait();
    const denied = unauthorized(request);
    if (denied) return denied;
    const input = (await request.json()) as ProductInput;
    const errors = validateProduct(input);
    const id = input.name?.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") ?? "";
    const taken = db.products.some((p) => p.id === id || p.name.toLowerCase() === input.name.trim().toLowerCase());
    if (!errors.name && taken) errors.name = "A product with this name already exists.";
    if (Object.keys(errors).length) return HttpResponse.json({ message: "Please fix the highlighted fields.", errors }, { status: 422 });
    const product = { ...input, name: input.name.trim(), id, was: input.was ?? null };
    db.products.push(product);
    return HttpResponse.json(product, { status: 201 });
  }),

  http.put("*/api/products/:id", async ({ request, params }) => {
    count("PUT /products/:id");
    await wait();
    const denied = unauthorized(request);
    if (denied) return denied;
    const index = db.products.findIndex((p) => p.id === params.id);
    if (index === -1) return HttpResponse.json({ message: "Product not found." }, { status: 404 });
    const input = (await request.json()) as ProductInput;
    const errors = validateProduct(input);
    if (Object.keys(errors).length) return HttpResponse.json({ message: "Please fix the highlighted fields.", errors }, { status: 422 });
    db.products[index] = { ...db.products[index], ...input, id: db.products[index].id };
    return HttpResponse.json(db.products[index]);
  }),

  http.delete("*/api/products/:id", async ({ request, params }) => {
    count("DELETE /products/:id");
    await wait();
    const denied = unauthorized(request);
    if (denied) return denied;
    db.products = db.products.filter((p) => p.id !== params.id);
    return new HttpResponse(null, { status: 204 });
  }),

  http.get("*/api/orders", async ({ request }) => {
    count("GET /orders");
    await wait();
    return unauthorized(request) ?? HttpResponse.json(db.orders);
  }),
];
