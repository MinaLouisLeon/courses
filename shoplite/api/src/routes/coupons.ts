// /api/coupons (capstone reference build): anyone can look up one code; admins manage them all.
import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { requireAuth, requireRole } from "../middleware/auth.ts";
import { HttpError } from "../middleware/errors.ts";
import { validate } from "../middleware/validate.ts";
import { Coupon } from "../models/Coupon.ts";
import { couponCodeParams, couponInput, couponPatch } from "../schemas.ts";
import { lookUp } from "../services/coupons.ts";

const notFound = (code: string) => new HttpError(404, `There's no coupon ${code}.`);

export function couponsRouter({ lookupLimit = 30 } = {}) {
  const router = Router();
  const admin = [requireAuth, requireRole("admin")];
  // Guessing codes one after another is how coupons leak (NFR-1): 30 lookups per 15 minutes per address
  const limiter = rateLimit({ windowMs: 15 * 60_000, limit: lookupLimit, standardHeaders: "draft-8", legacyHeaders: false, message: { message: "Too many coupon checks. Try again in 15 minutes.", fields: {} } });

  // Every coupon, newest first, with its usage: admin only. Fixed paths before "/:code"
  router.get("/", ...admin, async (_req, res) => {
    res.json(await Coupon.find().sort({ createdAt: -1 }));
  });

  router.post("/", ...admin, validate({ body: couponInput }), async (req, res) => {
    const coupon = await Coupon.create(req.body); // Mongoose checks the value against the kind; a duplicate is 409
    res.status(201).location(`/api/coupons/${coupon.code}`).json(coupon);
  });

  // Checkout's lookup: anyone, rate limited; answers only what's needed to work out the discount
  router.get("/:code", limiter, validate({ params: couponCodeParams }), async (req, res) => {
    res.json(await lookUp(String(req.params.code)));
  });

  router.patch("/:code", ...admin, validate({ params: couponCodeParams, body: couponPatch }), async (req, res) => {
    const code = String(req.params.code).toUpperCase();
    const coupon = await Coupon.findOne({ code });
    if (!coupon) throw notFound(code);
    coupon.set(req.body); // load, change, save: the value is checked against the (maybe new) kind
    await coupon.save();
    res.json(coupon);
  });

  // A coupon that's been used is part of past orders: switch it off instead (BR-6)
  router.delete("/:code", ...admin, validate({ params: couponCodeParams }), async (req, res) => {
    const code = String(req.params.code).toUpperCase();
    const coupon = await Coupon.findOne({ code });
    if (!coupon) throw notFound(code);
    if (coupon.uses > 0) throw new HttpError(409, `${code} has been used in ${coupon.uses} order(s). Deactivate it instead.`);
    await coupon.deleteOne();
    res.sendStatus(204);
  });

  return router;
}
