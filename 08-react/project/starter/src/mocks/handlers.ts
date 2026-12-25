// The pretend API (Mock Service Worker). The same handlers answer in the browser (browser.ts, a service worker)
// and in Vitest and Jest (server.ts, in Node). The URLs and answers are the ones milestone 7's Express API will give.
import { delay, http, HttpResponse } from "msw";
import { db } from "./db.ts";
import { cartLines, MAX_QTY } from "../lib/cart.ts";
import { checkoutSummary, isKnownCoupon } from "../lib/checkout.ts";
import { isGovernorate } from "../lib/delivery.ts";
import { isValidMobile, normalizePhone } from "../lib/phone.ts";
import { isRecord } from "../lib/validate.ts";
import type { CouponCode, OrderRequest, PlacedOrder } from "../lib/types.ts";

const API = "*/api";

async function wait() {
  db.requests += 1;
  if (db.latency > 0) await delay(db.latency);
}

const problem = (status: number, message: string, fields: Record<string, string> = {}) =>
  HttpResponse.json({ message, fields }, { status });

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
  if (typeof coupon !== "string" || (coupon.trim() !== "" && !isKnownCoupon(coupon))) fields.coupon = "This coupon doesn't exist.";
  if (Object.keys(fields).length > 0) return { order: null, fields };
  return { order: body as unknown as OrderRequest, fields };
}

export const handlers = [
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
    const rows = cartLines(order.lines, db.products);
    const subtotal = rows.reduce((sum, row) => sum + row.total, 0);
    const summary = checkoutSummary({ subtotal, governorate: order.address.governorate, coupon: order.coupon });
    if (order.payment === "cod" && !summary.cashOnDelivery)
      return problem(400, "Cash on delivery is for orders up to 5,000 EGP. Please pay by card.", { payment: "Pay by card for this order." });

    for (const line of order.lines) {
      const product = db.products.find((p) => p.id === line.id);
      if (product) product.stock -= line.qty;
    }
    const code = order.coupon.trim().toUpperCase();
    const placed: PlacedOrder = {
      id: `SL-${db.nextOrder++}`,
      lines: order.lines.map(({ id, qty }) => ({ id, qty })),
      customer: { ...order.customer, mobile: normalizePhone(order.customer.mobile), email: order.customer.email || null },
      address: order.address,
      payment: order.payment,
      coupon: code === "" ? null : (code as CouponCode),
      summary,
      status: "pending",
      placedAt: new Date().toISOString(),
    };
    db.orders.set(placed.id, placed);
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

  http.get(`${API}/orders/:id`, async ({ params }) => {
    await wait();
    const order = db.orders.get(String(params.id));
    return order ? HttpResponse.json(order) : problem(404, "We can't find that order.");
  }),
];
