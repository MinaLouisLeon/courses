// Homework three, part 2: the orders API.  npm run task assignments/homework-three
//
//   POST /api/orders  { lines: [{ productId, qty }], customer: { fullName, mobile }, governorate }
//     1. validate the body with zod (1–10 lines, qty 1–5, a real governorate: isGovernorate from src/lib/delivery.ts)
//     2. load the products by slug: an unknown one → 400 'There\'s no product with the id "<id>".'
//     3. take the stock ATOMICALLY, line by line:
//          Product.findOneAndUpdate({ slug, stock: { $gte: qty } }, { $inc: { stock: -qty } })
//        if a line fails, put back what you already took, then 409 "<name>: only <stock> left."
//     4. subtotal from the DATABASE's prices; delivery with deliveryFee(); the number from nextOrderNumber()
//        (in Order.ts: a counter increased with $inc. Counting the orders would give two orders the same number)
//     5. 201 + Location /api/orders/<id>
//   GET /api/orders/:id → the order; a malformed id is a CastError (400, already handled); unknown → 404
import { Router } from "express";
import { z } from "zod";
import { HttpError } from "../../src/middleware/errors.ts";
import { validate } from "../../src/middleware/validate.ts";
import { deliveryFee, isGovernorate } from "../../src/lib/delivery.ts";
import { Product } from "../../src/models/Product.ts";
import { nextOrderNumber, Order } from "./Order.ts";

export function ordersRouter() {
  const router = Router();
  // TODO
  void [z, HttpError, validate, deliveryFee, isGovernorate, Product, Order, nextOrderNumber];
  return router;
}
