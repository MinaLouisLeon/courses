// Coupons at checkout (docs/requirements/coupons.md): look one up, redeem it once per order, give it back if the
// order fails. Every check that matters happens in one atomic database update, so two customers can't both take
// the last use (CPN-09).
import { normalizeCode } from "../lib/checkout.ts";
import type { Coupon as CouponRules } from "../lib/types.ts";
import { HttpError } from "../middleware/errors.ts";
import { Coupon, publicView, usable } from "../models/Coupon.ts";

export const MESSAGES = {
  unknown: "This coupon doesn't exist.",
  expired: "This coupon has expired.",
  usedUp: "This coupon has been used up.",
} as const;

/** Why a coupon can't be used now, as the customer should read it; null if it can. */
async function problem(code: string, now: Date): Promise<string | null> {
  const coupon = await Coupon.findOne({ code });
  if (!coupon || !coupon.active) return MESSAGES.unknown; // an inactive coupon looks like no coupon (BR-4)
  if (coupon.expiresAt && coupon.expiresAt <= now) return MESSAGES.expired;
  if (coupon.maxUses !== null && coupon.maxUses !== undefined && coupon.uses >= coupon.maxUses) return MESSAGES.usedUp;
  return null;
}

/** GET /api/coupons/:code: the coupon's rules, or 404 (unknown, inactive) / 410 (expired, used up). */
export async function lookUp(rawCode: string, now = new Date()): Promise<CouponRules> {
  const code = normalizeCode(rawCode);
  const coupon = await Coupon.findOne(usable(code, now));
  if (coupon) return publicView(coupon) as CouponRules;
  const why = (await problem(code, now)) ?? MESSAGES.unknown;
  throw new HttpError(why === MESSAGES.unknown ? 404 : 410, why, { coupon: why });
}

/** The same check for an order, as a 400 on the coupon field. */
export async function forOrder(rawCode: string, now = new Date()): Promise<CouponRules | null> {
  if (rawCode.trim() === "") return null;
  try {
    return await lookUp(rawCode, now);
  } catch (error) {
    if (error instanceof HttpError) throw new HttpError(400, error.message, { coupon: error.message });
    throw error;
  }
}

/** Takes one use, atomically. Fails if someone else took the last use since lookUp. */
export async function redeem(code: string, now = new Date()): Promise<void> {
  const taken = await Coupon.findOneAndUpdate(usable(code, now), { $inc: { uses: 1 } });
  if (!taken) {
    const why = (await problem(code, now)) ?? MESSAGES.usedUp;
    throw new HttpError(400, why, { coupon: why });
  }
}

/** Gives a use back when the order couldn't be saved. */
export const release = (code: string) => Coupon.updateOne({ code, uses: { $gt: 0 } }, { $inc: { uses: -1 } });
