// Task 02, solution
import { Router } from "express";
import { z } from "zod";
import { HttpError } from "../../src/middleware/errors.ts";
import { requireApiKey } from "../../src/middleware/apiKey.ts";
import { validate } from "../../src/middleware/validate.ts";
import { Coupon } from "./Coupon.ts";

const codeParams = z.object({ code: z.string().trim().min(1).transform((c) => c.toUpperCase()) });
const checkQuery = z.object({ subtotal: z.coerce.number().int().min(0) });
type CodeParams = z.infer<typeof codeParams>;

export function couponsRouter() {
  const router = Router();
  const staff = requireApiKey();
  const notFound = (code: string) => new HttpError(404, `There's no coupon "${code}".`);

  router.get("/", staff, async (_req, res) => {
    res.json(await Coupon.find().sort({ code: 1 }));
  });

  router.get("/:code/check", validate({ params: codeParams, query: checkQuery }), async (req, res) => {
    const { code } = req.params as CodeParams;
    const { subtotal } = res.locals.query as z.infer<typeof checkQuery>;
    const coupon = await Coupon.findUsable(code);
    if (!coupon) throw new HttpError(404, "This coupon doesn't exist or has expired.");
    res.json({ code: coupon.code, discount: coupon.discountFor(subtotal) });
  });

  router.post("/", staff, async (req, res) => {
    const coupon = await Coupon.create(req.body); // the schema is the validation; unknown fields are dropped (strict)
    res.status(201).location(`/api/coupons/${coupon.code}`).json(coupon);
  });

  router.patch("/:code", staff, validate({ params: codeParams }), async (req, res) => {
    const { code } = req.params as CodeParams;
    const coupon = await Coupon.findOne({ code });
    if (!coupon) throw notFound(code);
    // load, change, save: every validator runs with the whole document (value's rule needs kind)
    coupon.set(req.body);
    await coupon.save();
    res.json(coupon);
  });

  router.delete("/:code", staff, validate({ params: codeParams }), async (req, res) => {
    const { code } = req.params as CodeParams;
    const { deletedCount } = await Coupon.deleteOne({ code });
    if (!deletedCount) throw notFound(code);
    res.sendStatus(204);
  });

  return router;
}
