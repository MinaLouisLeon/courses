// /api/orders: anyone can order (guests too); customers see their own orders; admins see and update all of them.
import { Router } from "express";
import { HttpError } from "../middleware/errors.ts";
import { requireAuth, requireRole } from "../middleware/auth.ts";
import { validate } from "../middleware/validate.ts";
import { Order } from "../models/Order.ts";
import { orderInput, orderListQuery, orderNumberParams, statusInput } from "../schemas.ts";
import { placeOrder } from "../services/orders.ts";
import type { z } from "zod";

type ListQuery = z.infer<typeof orderListQuery>;
const admin = [requireAuth, requireRole("admin")];

export function ordersRouter() {
  const router = Router();

  router.post("/", validate({ body: orderInput }), async (req, res) => {
    const order = await placeOrder(req.body, req.user?.id ?? null);
    res.status(201).location(`/api/orders/${order.number}`).json(order);
  });

  // The signed-in customer's orders, newest first. Fixed paths before "/:id"
  router.get("/mine", requireAuth, async (req, res) => {
    res.json(await Order.find({ user: req.user!.id }).sort({ createdAt: -1 }).limit(50));
  });

  // Every order, for the admin panel
  router.get("/", ...admin, validate({ query: orderListQuery }), async (_req, res) => {
    const { status, email, from, to, page, limit } = res.locals.query as ListQuery;
    // Only the fields we allow, never the raw query (Session 3: NoSQL injection)
    const filter: Record<string, unknown> = {};
    if (status) filter.status = status;
    if (email) filter["customer.email"] = email;
    if (from || to) filter.createdAt = { ...(from && { $gte: from }), ...(to && { $lt: new Date(to.getTime() + 86_400_000) }) }; // "to" includes that whole day
    const [items, total] = await Promise.all([
      Order.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      Order.countDocuments(filter),
    ]);
    res.set("X-Total-Count", String(total)).json(items);
  });

  // One order: its owner or an admin. For anyone else it doesn't exist (404, not 403: don't confirm it's there)
  router.get("/:id", requireAuth, validate({ params: orderNumberParams }), async (req, res) => {
    const order = await Order.findOne({ number: req.params.id });
    const mine = order && req.user!.role !== "admin" ? String(order.user) === req.user!.id : true;
    if (!order || !mine) throw new HttpError(404, "We can't find that order.");
    res.json(order);
  });

  router.patch("/:id/status", ...admin, validate({ params: orderNumberParams, body: statusInput }), async (req, res) => {
    const order = await Order.findOneAndUpdate({ number: req.params.id }, { status: req.body.status }, { returnDocument: "after", runValidators: true });
    if (!order) throw new HttpError(404, "We can't find that order.");
    res.json(order);
  });

  return router;
}
