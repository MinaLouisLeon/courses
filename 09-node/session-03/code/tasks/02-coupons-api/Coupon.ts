// The Coupon model from task 01 (complete). You don't need to change it.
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
    code: {
      type: String,
      required: [true, "Enter a code"],
      unique: true,
      uppercase: true,
      trim: true,
      match: [/^[A-Z0-9]{4,12}$/, "Codes are 4–12 letters and digits"],
    },
    kind: { type: String, required: true, enum: { values: ["percent", "amount"], message: "kind is percent or amount" } },
    value: {
      type: Number,
      required: true,
      validate: {
        // A validator that depends on another field. On save(), "this" is the document; in update validators
        // (findOneAndUpdate with runValidators) it's the Query, and kind isn't there: change coupons with save()
        validator(value: number) {
          const kind = (this as { kind?: string }).kind;
          return Number.isInteger(value) && (kind === "percent" ? value >= 1 && value <= 90 : value >= 1);
        },
        message: (props: { value: unknown }) => `${String(props.value)} isn't a valid value: 1–90 for percent, a whole number of pounds for amount`,
      },
    },
    minSubtotal: { type: Number, default: 0, min: 0 },
    expiresAt: { type: Date, default: null },
    active: { type: Boolean, default: true },
  },
  { timestamps: true },
);

couponSchema.method("isUsable", function (this: CouponDoc, now = new Date()) {
  return this.active && (!this.expiresAt || this.expiresAt > now);
});

couponSchema.method("discountFor", function (this: CouponDoc, subtotal: number, now = new Date()) {
  if (!this.isUsable(now) || subtotal < this.minSubtotal) return 0;
  return this.kind === "percent" ? Math.round((subtotal * this.value) / 100) : Math.min(this.value, subtotal);
});

couponSchema.static("findUsable", function (code: string, now = new Date()) {
  return this.findOne({ code: code.trim().toUpperCase(), active: true, $or: [{ expiresAt: null }, { expiresAt: { $gt: now } }] });
});

export const Coupon = (mongoose.models.Coupon as CouponModel | undefined) ?? mongoose.model<CouponFields, CouponModel>("Coupon", couponSchema);
