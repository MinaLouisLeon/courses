// The pretend API (Mock Service Worker). The same handlers answer in the browser (browser.ts, a service worker, when
// VITE_API_MOCK=true) and in Vitest and Jest (server.ts, in Node). They give the answers milestone 7's Express API
// gives (api/), so the shop's tests run without MongoDB. The real checks live in the API, tested in api/test/.
import { delay, http, HttpResponse } from "msw";
import { db } from "./db.ts";
import { cartLines, MAX_QTY } from "../lib/cart.ts";
import { checkoutSummary, normalizeCode } from "../lib/checkout.ts";
import { isGovernorate } from "../lib/delivery.ts";
import { isValidMobile, normalizePhone } from "../lib/phone.ts";
import { isRecord } from "../lib/validate.ts";
import type { Coupon, CouponKind, OrderRequest, OrderStatus, PlacedOrder } from "../lib/types.ts";
import type { AdminCoupon } from "../app/api.ts";
import type { MockUser } from "./db.ts";

const API = "*/api";

async function wait() {
  db.requests += 1;
  if (db.latency > 0) await delay(db.latency);
}

const problem = (status: number, message: string, fields: Record<string, string> = {}) =>
  HttpResponse.json({ message, fields }, { status });

// ---- Pretend tokens: shaped like a JWT (header.payload.signature) so the shop can read "exp", but not signed
const b64 = (data: unknown) => btoa(JSON.stringify(data)).replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_");
export const mockToken = (user: Pick<MockUser, "id" | "role">, expiresInSeconds = 2 * 60 * 60) =>
  `${b64({ alg: "none" })}.${b64({ sub: user.id, role: user.role, exp: Math.floor(Date.now() / 1000) + expiresInSeconds })}.mock`;

/** The signed-in user, null for guests, or a 401 answer for a bad or expired token (like the API's authenticate). */
function whoIs(request: Request): MockUser | null | Response {
  const header = request.headers.get("Authorization");
  if (!header) return null;
  try {
    const payload = JSON.parse(atob(header.replace(/^Bearer /, "").split(".")[1]!.replace(/-/g, "+").replace(/_/g, "/"))) as { sub: string; exp: number };
    const user = db.users.find((u) => u.id === payload.sub);
    if (user && payload.exp * 1000 > Date.now()) return user;
  } catch {
    // falls through to 401
  }
  return problem(401, "Your session has expired. Please sign in again.");
}

const publicUser = ({ id, name, email, role }: MockUser) => ({ id, name, email, role });

/** Checks an order the way a server must: the browser's data can't be trusted. Returns field errors. */
export function checkOrder(body: unknown): { order: OrderRequest | null; fields: Record<string, string> } {
  const fields: Record<string, string> = {};
  if (!isRecord(body)) return { order: null, fields: { form: "Send the order as JSON." } };
  const { lines, customer, address, payment, coupon } = body as Partial<Record<keyof OrderRequest, unknown>>;
  if (!Array.isArray(lines) || lines.length === 0) fields.lines = "Your cart is empty.";
  const c = isRecord(customer) ? customer : {};
  const a = isRecord(address) ? address : {};
  if (typeof c.fullName !== "string" || c.fullName.trim().length < 3) fields.fullName = "Enter your full name.";
  if (typeof c.mobile !== "string" || !isValidMobile(c.mobile)) fields.mobile = "Enter an Egyptian mobile number, for example 010 1234 5678.";
  if (c.email !== null && c.email !== undefined && (typeof c.email !== "string" || !/^\S+@\S+\.\S+$/.test(c.email)))
    fields.email = "Enter a valid email address, or leave it empty.";
  if (!isGovernorate(a.governorate)) fields.governorate = "Choose a governorate.";
  if (typeof a.city !== "string" || a.city.trim() === "") fields.city = "Enter your city or area.";
  if (typeof a.street !== "string" || a.street.trim() === "") fields.street = "Enter your street and building.";
  if (payment !== "card" && payment !== "cod") fields.payment = "Choose how you'll pay.";
  if (typeof coupon !== "string") fields.coupon = "This coupon doesn't exist."; // whether it can be used: couponProblem
  if (Object.keys(fields).length > 0) return { order: null, fields };
  return { order: body as unknown as OrderRequest, fields };
}

// ---- Coupons: the API's rules (api/src/services/coupons.ts and models/Coupon.ts), on the pretend database
const COUPON_MESSAGES = { unknown: "This coupon doesn't exist.", expired: "This coupon has expired.", usedUp: "This coupon has been used up." };

/** Why this code can't be used now, or null. Inactive looks like unknown (coupons.md BR-4). */
function couponProblem(code: string): { status: 404 | 410; message: string } | null {
  const c = db.coupons.find((x) => x.code === normalizeCode(code));
  if (!c || !c.active) return { status: 404, message: COUPON_MESSAGES.unknown };
  if (c.expiresAt && new Date(c.expiresAt) <= new Date()) return { status: 410, message: COUPON_MESSAGES.expired };
  if (c.maxUses !== null && c.uses >= c.maxUses) return { status: 410, message: COUPON_MESSAGES.usedUp };
  return null;
}
/** Like the API: a date-only value means the end of that day (UTC). */
const toEnd = (d: string | null | undefined) => (d ? new Date(/^\d{4}-\d{2}-\d{2}$/.test(d) ? `${d}T23:59:59.999Z` : d).toISOString() : null);
const rulesOf = ({ code, kind, value, minSubtotal }: AdminCoupon): Coupon => ({ code, kind, value, minSubtotal });

/** The model's checks: field → message. */
function checkCoupon(c: Partial<AdminCoupon>): Record<string, string> {
  const fields: Record<string, string> = {};
  const kinds: CouponKind[] = ["percent", "fixed", "freeship"];
  if (typeof c.code !== "string" || !/^[A-Z0-9]{3,20}$/.test(c.code)) fields.code = "Use 3 to 20 letters and digits";
  if (!kinds.includes(c.kind as CouponKind)) fields.kind = "Choose percent, fixed or freeship";
  const v = c.value ?? 0;
  const fits = !Number.isInteger(v) ? false : c.kind === "percent" ? v >= 1 && v <= 90 : c.kind === "fixed" ? v >= 1 : v === 0;
  if (!fits) fields.value = "A percentage is 1 to 90, an amount at least 1 EGP, free delivery has no value";
  if (!Number.isInteger(c.minSubtotal ?? 0) || (c.minSubtotal ?? 0) < 0) fields.minSubtotal = "Can't be negative";
  if (c.maxUses !== null && c.maxUses !== undefined && (!Number.isInteger(c.maxUses) || c.maxUses < 1)) fields.maxUses = "At least 1, or empty for no limit";
  return fields;
}

function adminOnly(request: Request): Response | null {
  const user = whoIs(request);
  if (user instanceof Response) return user;
  if (user?.role !== "admin") return problem(user ? 403 : 401, user ? "You don't have permission to do that." : "Please sign in.");
  return null;
}

const couponHandlers = [
  http.get(`${API}/coupons`, async ({ request }) => {
    await wait();
    return adminOnly(request) ?? HttpResponse.json(db.coupons);
  }),

  http.post(`${API}/coupons`, async ({ request }) => {
    await wait();
    const denied = adminOnly(request);
    if (denied) return denied;
    const body = (await request.json().catch(() => ({}))) as Partial<AdminCoupon>;
    const coupon: AdminCoupon = {
      code: String(body.code ?? "").trim().toUpperCase(),
      kind: body.kind as CouponKind,
      value: body.value ?? 0,
      minSubtotal: body.minSubtotal ?? 0,
      active: body.active ?? true,
      expiresAt: toEnd(body.expiresAt),
      maxUses: body.maxUses ?? null,
      uses: 0,
      createdAt: new Date().toISOString(),
    };
    const fields = checkCoupon(coupon);
    if (Object.keys(fields).length > 0) return problem(400, "Please check the highlighted fields.", fields);
    if (db.coupons.some((c) => c.code === coupon.code)) return problem(409, "That code is already used.", { code: "Already used" });
    db.coupons.unshift(coupon);
    db.save();
    return HttpResponse.json(coupon, { status: 201 });
  }),

  http.get(`${API}/coupons/:code`, async ({ params }) => {
    await wait();
    const why = couponProblem(String(params.code));
    if (why) return problem(why.status, why.message, { coupon: why.message });
    return HttpResponse.json(rulesOf(db.coupons.find((c) => c.code === normalizeCode(String(params.code)))!));
  }),

  http.patch(`${API}/coupons/:code`, async ({ params, request }) => {
    await wait();
    const denied = adminOnly(request);
    if (denied) return denied;
    const coupon = db.coupons.find((c) => c.code === normalizeCode(String(params.code)));
    if (!coupon) return problem(404, `There's no coupon ${normalizeCode(String(params.code))}.`);
    const { code: _code, uses: _uses, createdAt: _created, ...changes } = (await request.json().catch(() => ({}))) as Partial<AdminCoupon>;
    const next = { ...coupon, ...changes, expiresAt: changes.expiresAt === undefined ? coupon.expiresAt : toEnd(changes.expiresAt) };
    const fields = checkCoupon(next);
    if (Object.keys(fields).length > 0) return problem(400, "Please check the highlighted fields.", fields);
    Object.assign(coupon, next);
    db.save();
    return HttpResponse.json(coupon);
  }),

  http.delete(`${API}/coupons/:code`, async ({ params, request }) => {
    await wait();
    const denied = adminOnly(request);
    if (denied) return denied;
    const code = normalizeCode(String(params.code));
    const coupon = db.coupons.find((c) => c.code === code);
    if (!coupon) return problem(404, `There's no coupon ${code}.`);
    if (coupon.uses > 0) return problem(409, `${code} has been used in ${coupon.uses} order(s). Deactivate it instead.`);
    db.coupons = db.coupons.filter((c) => c !== coupon);
    db.save();
    return new HttpResponse(null, { status: 204 });
  }),
];

export const handlers = [
  ...couponHandlers,
  http.get(`${API}/products`, async () => {
    await wait();
    return HttpResponse.json(db.products);
  }),

  http.get(`${API}/products/:id`, async ({ params }) => {
    await wait();
    const product = db.products.find((p) => p.id === params.id);
    return product ? HttpResponse.json(product) : problem(404, "There's no product with that id.");
  }),

  http.post(`${API}/orders`, async ({ request }) => {
    await wait();
    const user = whoIs(request);
    if (user instanceof Response) return user;
    const { order, fields } = checkOrder(await request.json().catch(() => null));
    if (!order) return problem(400, "Please check the highlighted fields.", fields);

    // Every line must be a real product, in stock, at most MAX_QTY. Prices come from the database, not the browser.
    for (const line of order.lines) {
      const product = db.products.find((p) => p.id === line.id);
      if (!product) return problem(400, `"${line.id}" isn't sold here any more. Remove it from your cart.`);
      if (!Number.isInteger(line.qty) || line.qty < 1 || line.qty > MAX_QTY) return problem(400, `Choose 1 to ${MAX_QTY} of ${product.name}.`);
      if (line.qty > product.stock)
        return problem(409, product.stock === 0 ? `${product.name} has just sold out.` : `Only ${product.stock} ${product.name} left.`);
    }
    const code = normalizeCode(order.coupon);
    const couponIssue = code === "" ? null : couponProblem(code);
    if (couponIssue) return problem(400, couponIssue.message, { coupon: couponIssue.message });
    const coupon = code === "" ? null : db.coupons.find((c) => c.code === code)!;
    const rows = cartLines(order.lines, db.products);
    const subtotal = rows.reduce((sum, row) => sum + row.total, 0);
    const summary = checkoutSummary({ subtotal, governorate: order.address.governorate, coupon: coupon && rulesOf(coupon) });
    if (order.payment === "cod" && !summary.cashOnDelivery)
      return problem(400, "Cash on delivery is for orders up to 5,000 EGP. Please pay by card.", { payment: "Pay by card for this order." });

    for (const line of order.lines) {
      const product = db.products.find((p) => p.id === line.id);
      if (product) product.stock -= line.qty;
    }
    if (coupon) coupon.uses += 1;
    const placed: PlacedOrder = {
      id: `SL-${db.nextOrder++}`,
      lines: order.lines.map(({ id, qty }) => ({ id, qty })),
      customer: { ...order.customer, mobile: normalizePhone(order.customer.mobile), email: order.customer.email || null },
      address: order.address,
      payment: order.payment,
      coupon: coupon?.code ?? null,
      summary,
      status: "pending",
      placedAt: new Date().toISOString(),
    };
    db.orders.set(placed.id, placed);
    db.owners.set(placed.id, user?.id ?? null);
    db.save();
    return HttpResponse.json(placed, { status: 201 });
  }),

  http.post(`${API}/messages`, async ({ request }) => {
    await wait();
    const body: unknown = await request.json().catch(() => null);
    const m = isRecord(body) ? body : {};
    const fields: Record<string, string> = {};
    if (typeof m.name !== "string" || m.name.trim() === "") fields.name = "Enter your name.";
    if (typeof m.email !== "string" || !/^\S+@\S+\.\S+$/.test(m.email)) fields.email = "Enter a valid email address.";
    if (typeof m.message !== "string" || m.message.trim().length < 10) fields.message = "Write at least 10 characters.";
    if (Object.keys(fields).length > 0) return problem(400, "Please check the highlighted fields.", fields);
    db.messages += 1;
    return HttpResponse.json({ id: `M-${db.messages}` }, { status: 201 });
  }),

  // ---- Accounts
  http.post(`${API}/auth/register`, async ({ request }) => {
    await wait();
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim().toLowerCase();
    const password = String(body?.password ?? "");
    const fields: Record<string, string> = {};
    if (name.length < 2) fields.name = "Enter your name";
    if (!/^\S+@\S+\.\S+$/.test(email)) fields.email = "Enter a valid email address";
    if (password.length < 8) fields.password = "Use at least 8 characters";
    if (Object.keys(fields).length > 0) return problem(400, "Please check the highlighted fields.", fields);
    if (db.users.some((u) => u.email === email)) return problem(409, "That email is already registered.", { email: "Already used" });
    const user: MockUser = { id: `u-${db.users.length + 1}`, name, email, role: "customer", password };
    db.users.push(user);
    db.save();
    return HttpResponse.json({ token: mockToken(user), user: publicUser(user) }, { status: 201 });
  }),

  http.post(`${API}/auth/login`, async ({ request }) => {
    await wait();
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    const user = db.users.find((u) => u.email === String(body?.email ?? "").trim().toLowerCase());
    if (!user || user.password !== body?.password) return problem(401, "Wrong email or password.");
    return HttpResponse.json({ token: mockToken(user), user: publicUser(user) });
  }),

  http.get(`${API}/auth/me`, async ({ request }) => {
    await wait();
    const user = whoIs(request);
    if (user instanceof Response) return user;
    return user ? HttpResponse.json(publicUser(user)) : problem(401, "Please sign in.");
  }),

  http.patch(`${API}/auth/password`, async ({ request }) => {
    await wait();
    const user = whoIs(request);
    if (user instanceof Response) return user;
    if (!user) return problem(401, "Please sign in.");
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    if (body?.current !== user.password) return problem(400, "Please check the highlighted fields.", { current: "That isn't your current password" });
    if (typeof body.next !== "string" || body.next.length < 8) return problem(400, "Please check the highlighted fields.", { next: "Use at least 8 characters" });
    user.password = body.next;
    db.save();
    return new HttpResponse(null, { status: 204 });
  }),

  // ---- Orders: yours, one (owner or staff), every order (staff), status (staff)
  http.get(`${API}/orders/mine`, async ({ request }) => {
    await wait();
    const user = whoIs(request);
    if (user instanceof Response) return user;
    if (!user) return problem(401, "Please sign in.");
    const mine = [...db.orders.values()].filter((o) => db.owners.get(o.id) === user.id).reverse();
    return HttpResponse.json(mine);
  }),

  http.get(`${API}/orders`, async ({ request }) => {
    await wait();
    const user = whoIs(request);
    if (user instanceof Response) return user;
    if (!user) return problem(401, "Please sign in.");
    if (user.role !== "admin") return problem(403, "You don't have permission to do that.");
    const url = new URL(request.url);
    const status = url.searchParams.get("status");
    const page = Number(url.searchParams.get("page") ?? 1);
    const all = [...db.orders.values()].reverse().filter((o) => !status || o.status === status);
    return HttpResponse.json(all.slice((page - 1) * 20, page * 20), { headers: { "X-Total-Count": String(all.length) } });
  }),

  http.get(`${API}/orders/:id`, async ({ params, request }) => {
    await wait();
    const user = whoIs(request);
    if (user instanceof Response) return user;
    if (!user) return problem(401, "Please sign in.");
    const order = db.orders.get(String(params.id));
    const mine = order && (user.role === "admin" || db.owners.get(order.id) === user.id);
    return mine ? HttpResponse.json(order) : problem(404, "We can't find that order.");
  }),

  http.patch(`${API}/orders/:id/status`, async ({ params, request }) => {
    await wait();
    const user = whoIs(request);
    if (user instanceof Response) return user;
    if (user?.role !== "admin") return problem(user ? 403 : 401, user ? "You don't have permission to do that." : "Please sign in.");
    const order = db.orders.get(String(params.id));
    if (!order) return problem(404, "We can't find that order.");
    const body = (await request.json().catch(() => null)) as { status?: OrderStatus } | null;
    if (!body?.status) return problem(400, "Please check the highlighted fields.", { status: "Choose a status" });
    order.status = body.status;
    db.save();
    return HttpResponse.json(order);
  }),

  // ---- Store admin: change a product
  http.patch(`${API}/products/:id`, async ({ params, request }) => {
    await wait();
    const user = whoIs(request);
    if (user instanceof Response) return user;
    if (user?.role !== "admin") return problem(user ? 403 : 401, user ? "You don't have permission to do that." : "Please sign in.");
    const product = db.products.find((p) => p.id === params.id);
    if (!product) return problem(404, "There's no product with that id.");
    const changes = (await request.json().catch(() => ({}))) as { price?: number; stock?: number };
    if (changes.stock !== undefined && (!Number.isInteger(changes.stock) || changes.stock < 0)) return problem(400, "Please check the highlighted fields.", { stock: "Stock can't be negative" });
    if (changes.price !== undefined && (!Number.isInteger(changes.price) || changes.price < 1)) return problem(400, "Please check the highlighted fields.", { price: "Price must be at least 1 EGP" });
    if (changes.price !== undefined && product.was !== null && product.was <= changes.price) return problem(400, "Please check the highlighted fields.", { was: "The old price must be more than the price" });
    Object.assign(product, changes);
    db.save();
    return HttpResponse.json(product);
  }),

  // ---- Reviews
  http.get(`${API}/products/:id/reviews`, async ({ params }) => {
    await wait();
    if (!db.products.some((p) => p.id === params.id)) return problem(404, "There's no product with that id.");
    return HttpResponse.json((db.reviews.get(String(params.id)) ?? []).map(({ userId: _u, ...r }) => r));
  }),

  http.post(`${API}/products/:id/reviews`, async ({ params, request }) => {
    await wait();
    const user = whoIs(request);
    if (user instanceof Response) return user;
    if (user?.role !== "customer") return problem(user ? 403 : 401, user ? "You don't have permission to do that." : "Please sign in.");
    const product = db.products.find((p) => p.id === params.id);
    if (!product) return problem(404, "There's no product with that id.");
    const list = db.reviews.get(product.id) ?? [];
    if (list.some((r) => r.userId === user.id)) return problem(409, "You've already reviewed this product.", { rating: "Already reviewed" });
    const body = (await request.json().catch(() => null)) as { rating?: number; text?: string } | null;
    const rating = body?.rating;
    if (!Number.isInteger(rating) || rating! < 1 || rating! > 5) return problem(400, "Please check the highlighted fields.", { rating: "Choose 1 to 5 stars" });
    const review = { id: `r-${list.length + 1}`, userId: user.id, name: user.name, rating: rating!, text: (body?.text ?? "").trim(), createdAt: new Date().toISOString() };
    db.reviews.set(product.id, [review, ...list]);
    const all = db.reviews.get(product.id)!;
    product.rating = { average: Math.round((all.reduce((s, r) => s + r.rating, 0) / all.length) * 10) / 10, count: all.length };
    db.save();
    const { userId: _u, ...shown } = review;
    return HttpResponse.json({ review: shown, rating: product.rating }, { status: 201 });
  }),
];
