// Homework three, solution: the orders API
import { Router } from "express";
import { z } from "zod";
import { HttpError } from "../../src/middleware/errors.ts";
import { validate } from "../../src/middleware/validate.ts";
import { deliveryFee, isGovernorate } from "../../src/lib/delivery.ts";
import { Product } from "../../src/models/Product.ts";
import { nextOrderNumber, Order } from "./Order.ts";

const orderInput = z.object({
  lines: z.array(z.object({ productId: z.string().min(1), qty: z.number().int().min(1).max(5) })).min(1).max(10),
  customer: z.object({ fullName: z.string().trim().min(3), mobile: z.string().trim().min(10) }),
  governorate: z.string().refine(isGovernorate, "Choose one of the 27 governorates"),
});
type OrderInput = z.infer<typeof orderInput>;

export function ordersRouter() {
  const router = Router();

  router.post("/", validate({ body: orderInput }), async (req, res) => {
    const input = req.body as OrderInput;
    const slugs = input.lines.map((l) => l.productId);
    const products = await Product.find({ slug: { $in: slugs } });
    const bySlug = new Map(products.map((p) => [p.slug, p]));
    const missing = slugs.find((s) => !bySlug.has(s));
    if (missing) throw new HttpError(400, `There's no product with the id "${missing}".`);

    // Take the stock line by line. The filter { stock: { $gte: qty } } and the $inc happen in ONE operation on the
    // server, so two orders at the same moment can't both take the last lamp.
    const taken: { slug: string; qty: number }[] = [];
    for (const line of input.lines) {
      const updated = await Product.findOneAndUpdate({ slug: line.productId, stock: { $gte: line.qty } }, { $inc: { stock: -line.qty } });
      if (!updated) {
        // Put back what this order already took (a transaction does this for you on a replica set: see the guide)
        await Promise.all(taken.map((t) => Product.updateOne({ slug: t.slug }, { $inc: { stock: t.qty } })));
        const product = await Product.findOne({ slug: line.productId });
        throw new HttpError(409, `${product!.name}: only ${product!.stock} left.`, { lines: "Not enough stock" });
      }
      taken.push({ slug: line.productId, qty: line.qty });
    }

    const lines = input.lines.map(({ productId, qty }) => {
      const p = bySlug.get(productId)!;
      return { product: p._id, productId, name: p.name, price: p.price, qty };
    });
    const subtotal = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
    const delivery = deliveryFee(input.governorate as Parameters<typeof deliveryFee>[0], subtotal);
    // Not countDocuments() + 1: two orders at the same moment would get the same number (try it: the test catches it)
    const number = await nextOrderNumber();
    let order;
    try {
      order = await Order.create({ number, lines, customer: input.customer, governorate: input.governorate, subtotal, delivery, total: subtotal + delivery });
    } catch (error) {
      await Promise.all(taken.map((t) => Product.updateOne({ slug: t.slug }, { $inc: { stock: t.qty } }))); // don't lose stock
      throw error;
    }
    res.status(201).location(`/api/orders/${order._id}`).json(order);
  });

  router.get("/:id", async (req, res) => {
    const order = await Order.findById(req.params.id); // a malformed id throws a CastError → 400
    if (!order) throw new HttpError(404, "We can't find that order.");
    res.json(order);
  });

  return router;
}
