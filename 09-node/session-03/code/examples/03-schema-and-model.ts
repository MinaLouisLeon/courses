// 03 · Schemas and models with Mongoose:  npm run example 03
import mongoose, { Schema, type InferSchemaType } from "mongoose";
import { connect, disconnect } from "./connect.ts";

// A schema: the fields, their types and their rules
const couponSchema = new Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true, trim: true, match: /^[A-Z0-9]{4,12}$/ },
    kind: { type: String, enum: ["percent", "amount"], required: true },
    value: { type: Number, required: true, min: 1 },
    minSubtotal: { type: Number, default: 0 },
    expiresAt: { type: Date },
    uses: { type: Number, default: 0 },
  },
  { timestamps: true },
);

// Instance methods: what one coupon can do
couponSchema.methods.discountFor = function (subtotal: number): number {
  if (subtotal < this.minSubtotal || (this.expiresAt && this.expiresAt < new Date())) return 0;
  return this.kind === "percent" ? Math.round((subtotal * this.value) / 100) : Math.min(this.value, subtotal);
};

// Statics: queries on the whole collection
couponSchema.statics.findActive = function () {
  return this.find({ $or: [{ expiresAt: null }, { expiresAt: { $gt: new Date() } }] });
};

type Coupon = InferSchemaType<typeof couponSchema>; // the TypeScript type, from the schema
const Coupon = mongoose.model("ExampleCoupon", couponSchema);

// Casting: Mongoose converts what it can ("10" → 10, "welcome" → "WELCOME")
const coupon = new Coupon({ code: " welcome ", kind: "percent", value: "10" });
console.log("cast:", coupon.code, typeof coupon.value, coupon.value, "defaults:", coupon.minSubtotal, coupon.uses);

// Validate without saving (save() runs the same validation first)
const bad = new Coupon({ code: "x!", kind: "half", value: 0 });
try {
  await bad.validate();
} catch (error) {
  for (const [path, e] of Object.entries((error as mongoose.Error.ValidationError).errors)) console.log(`  ${path}: ${e.message}`);
}

await connect();
await Coupon.deleteMany({});
await coupon.save(); // validates, then inserts
const saved = (await Coupon.findOne({ code: "WELCOME" }))!;
console.log("discount on 1,200 EGP:", (saved as unknown as { discountFor(n: number): number }).discountFor(1200));
console.log("active:", (await (Coupon as unknown as { findActive(): Promise<Coupon[]> }).findActive()).map((c) => c.code));
await Coupon.collection.drop();
await disconnect();
