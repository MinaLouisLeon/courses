// Task 01: ShopLite's Coupon model. Make the tests pass:  npm run task tasks/01-coupon-model
//
//   code         required, unique, uppercase, trimmed, 4–12 letters and digits ("Codes are 4–12 letters and digits")
//   kind         required, "percent" or "amount" ("kind is percent or amount")
//   value        required, a whole number: 1–90 for percent, 1 or more for amount (a validator that reads this.kind)
//   minSubtotal  default 0, not negative
//   expiresAt    a Date, default null (never expires)
//   active       default true
//   timestamps
//   methods:  isUsable(now = new Date())  and  discountFor(subtotal, now = new Date())
//             (0 when not usable or below minSubtotal; percent rounds; amount is never more than the subtotal)
//   statics:  findUsable(code, now = new Date())  an active, unexpired coupon with that code, in any case
//
// The types are written for you: fill in the schema's rules, then the methods and the static.
import mongoose, { Schema, type HydratedDocument, type Model } from "mongoose";

// With methods and statics, Mongoose's documented TypeScript pattern is three interfaces:
// the stored fields, the methods of one document, and the model with its statics.
export interface CouponFields {
  code: string;
  kind: "percent" | "amount";
  value: number;
  minSubtotal: number;
  expiresAt: Date | null;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}
export interface CouponMethods {
  isUsable(now?: Date): boolean;
  discountFor(subtotal: number, now?: Date): number;
}
export type CouponDoc = HydratedDocument<CouponFields, CouponMethods>;
export interface CouponModel extends Model<CouponFields, object, CouponMethods> {
  findUsable(code: string, now?: Date): Promise<CouponDoc | null>;
}

const couponSchema = new Schema<CouponFields, CouponModel, CouponMethods>(
  {
    code: { type: String },
    kind: { type: String },
    value: { type: Number },
    minSubtotal: { type: Number },
    expiresAt: { type: Date },
    active: { type: Boolean },
  },
  // TODO: timestamps
);

// TODO: isUsable, discountFor (couponSchema.method) and findUsable (couponSchema.static)

export const Coupon = (mongoose.models.Coupon as CouponModel | undefined) ?? mongoose.model<CouponFields, CouponModel>("Coupon", couponSchema);
