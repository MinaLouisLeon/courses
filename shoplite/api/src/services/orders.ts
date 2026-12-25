// Placing an order: the business rules, apart from HTTP. The route only validates the body and sends the answer.
import { checkoutSummary } from "../lib/checkout.ts";
import { normalizePhone } from "../lib/phone.ts";
import type { Governorate } from "../lib/types.ts";
import { HttpError } from "../middleware/errors.ts";
import { nextOrderNumber, Order } from "../models/Order.ts";
import { Product } from "../models/Product.ts";
import type { OrderInput } from "../schemas.ts";
import { forOrder, redeem, release } from "./coupons.ts";

const giveBack = (taken: { slug: string; qty: number }[]) =>
  Promise.all(taken.map((t) => Product.updateOne({ slug: t.slug }, { $inc: { stock: t.qty } })));

export async function placeOrder(input: OrderInput, userId: string | null) {
  // One line per product: two lines of the same product are merged (at most 5)
  const merged = new Map<string, number>();
  for (const l of input.lines) merged.set(l.id, (merged.get(l.id) ?? 0) + l.qty);
  for (const [, qty] of merged) if (qty > 5) throw new HttpError(400, "At most 5 of each product.", { lines: "At most 5 of each product" });

  const products = await Product.find({ slug: { $in: [...merged.keys()] } });
  const bySlug = new Map(products.map((p) => [p.slug, p]));
  for (const slug of merged.keys()) {
    if (!bySlug.has(slug)) throw new HttpError(400, `"${slug}" isn't sold here any more. Remove it from your cart.`, { lines: "Unknown product" });
  }

  // Prices come from the database, never from the browser
  const lines = [...merged].map(([slug, qty]) => {
    const p = bySlug.get(slug)!;
    return { id: slug, product: p._id, name: p.name, price: p.price, qty };
  });
  const subtotal = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  // The coupon comes from the database too: active, unexpired, not used up (coupons.md)
  const coupon = await forOrder(input.coupon);
  const summary = checkoutSummary({ subtotal, governorate: input.address.governorate as Governorate, coupon });
  if (input.payment === "cod" && !summary.cashOnDelivery) {
    throw new HttpError(400, "Cash on delivery is for orders up to 5,000 EGP. Please pay by card.", { payment: "Pay by card for this order." });
  }

  // Take the stock atomically, line by line; undo on failure (Session 3)
  const taken: { slug: string; qty: number }[] = [];
  for (const l of lines) {
    const ok = await Product.findOneAndUpdate({ slug: l.id, stock: { $gte: l.qty } }, { $inc: { stock: -l.qty } });
    if (!ok) {
      await giveBack(taken);
      const left = (await Product.findOne({ slug: l.id }))?.stock ?? 0;
      throw new HttpError(409, left === 0 ? `${l.name} has just sold out.` : `Only ${left} ${l.name} left.`, { lines: "Not enough stock" });
    }
    taken.push({ slug: l.id, qty: l.qty });
  }

  // Take one use of the coupon, atomically: if someone just took the last one, give the stock back (CPN-09)
  if (coupon) {
    try {
      await redeem(coupon.code);
    } catch (error) {
      await giveBack(taken);
      throw error;
    }
  }

  try {
    return await Order.create({
      number: await nextOrderNumber(),
      user: userId,
      lines,
      customer: { ...input.customer, mobile: normalizePhone(input.customer.mobile) },
      address: input.address,
      payment: input.payment,
      coupon: coupon?.code ?? null,
      summary,
    });
  } catch (error) {
    await giveBack(taken);
    if (coupon) await release(coupon.code);
    throw error;
  }
}
