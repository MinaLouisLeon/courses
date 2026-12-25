// MSW request handlers: a pretend server, used by the integration tests (and reusable in the browser).
import { delay, http, HttpResponse } from "msw";
import { PRODUCTS } from "../data/products.ts";

const COUPONS: Record<string, number> = { SAVE10: 10, EID20: 20 };
let nextOrder = 1042;

export const handlers = [
  http.get("*/api/products", async () => {
    await delay(20);
    return HttpResponse.json(PRODUCTS);
  }),
  http.get("*/api/coupons/:code", ({ params }) => {
    const code = String(params.code);
    const percent = COUPONS[code];
    return percent ? HttpResponse.json({ code, percent }) : HttpResponse.json({ message: "Unknown coupon" }, { status: 404 });
  }),
  http.post("*/api/orders", async ({ request }) => {
    const order = (await request.json()) as { items: unknown[] };
    if (!order.items?.length) return HttpResponse.json({ message: "Your cart is empty." }, { status: 400 });
    return HttpResponse.json({ orderId: `SL-${nextOrder++}` }, { status: 201 });
  }),
];
