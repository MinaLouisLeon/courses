// The Coupon model (capstone reference build, docs/requirements/coupons.md): admins create coupons, checkout uses them.
import mongoose, { Schema, type InferSchemaType, type HydratedDocument } from "mongoose";

export const COUPON_KINDS = ["percent", "fixed", "freeship"] as const;
const CODE = /^[A-Z0-9]{3,20}$/;
const whole = { validator: (n: number | null) => n === null || Number.isInteger(n), message: "Use a whole number" };

const couponSchema = new Schema(
  {
    code: { type: String, required: [true, "Enter a code"], unique: true, uppercase: true, trim: true, match: [CODE, "Use 3 to 20 letters and digits"] },
    kind: { type: String, required: true, enum: { values: COUPON_KINDS, message: "Choose percent, fixed or freeship" } },
    value: {
      type: Number,
      default: 0,
      // The value means something different for each kind (BR-2): checked against the kind
      validate: [
        whole,
        {
          validator(this: { kind: string }, value: number) {
            if (this.kind === "percent") return value >= 1 && value <= 90;
            if (this.kind === "fixed") return value >= 1;
            return value === 0;
          },
          message: "A percentage is 1 to 90, an amount at least 1 EGP, free delivery has no value",
        },
      ],
    },
    minSubtotal: { type: Number, default: 0, min: [0, "Can't be negative"], validate: whole },
    active: { type: Boolean, default: true },
    expiresAt: { type: Date, default: null },
    maxUses: { type: Number, default: null, min: [1, "At least 1, or empty for no limit"], validate: whole },
    uses: { type: Number, default: 0, min: 0 },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret: Record<string, unknown>) {
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
      },
    },
  },
);

export type CouponFields = InferSchemaType<typeof couponSchema>;
export type CouponDoc = HydratedDocument<CouponFields>;

/** The filter for a coupon a customer can use right now: active, not expired, not used up (BR-3). */
export const usable = (code: string, now: Date) => ({
  code,
  active: true,
  $and: [
    { $or: [{ expiresAt: null }, { expiresAt: { $gt: now } }] },
    { $or: [{ maxUses: null }, { $expr: { $lt: ["$uses", "$maxUses"] } }] },
  ],
});

/** What a customer may see: enough to work out the discount, nothing about usage. */
export const publicView = (c: CouponFields) => ({ code: c.code, kind: c.kind, value: c.value, minSubtotal: c.minSubtotal });

export const Coupon = (mongoose.models.Coupon as mongoose.Model<CouponFields>) ?? mongoose.model("Coupon", couponSchema);
