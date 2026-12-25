// Orders, in the shape the React shop already uses (milestone 6's Order type): the public id is the order number.
import mongoose, { Schema, type InferSchemaType } from "mongoose";
import { GOVERNORATES } from "../lib/delivery.ts";

export const ORDER_STATUSES = ["pending", "packed", "shipped", "delivered", "cancelled"] as const;

const lineSchema = new Schema(
  {
    id: { type: String, required: true }, // the product's slug, as in the shop's CartLine
    product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    name: { type: String, required: true }, // copies: what the customer saw and paid
    price: { type: Number, required: true },
    qty: { type: Number, required: true, min: 1, max: 5 },
  },
  { _id: false },
);

const orderSchema = new Schema(
  {
    number: { type: String, required: true, unique: true },
    user: { type: Schema.Types.ObjectId, ref: "User", default: null, index: true }, // null for guest checkouts
    lines: { type: [lineSchema], validate: { validator: (l: unknown[]) => l.length > 0, message: "An order needs at least one line" } },
    customer: {
      fullName: { type: String, required: true },
      mobile: { type: String, required: true },
      email: { type: String, default: null },
    },
    address: {
      governorate: { type: String, required: true, enum: GOVERNORATES },
      city: { type: String, required: true },
      street: { type: String, required: true },
    },
    payment: { type: String, enum: ["card", "cod"], required: true },
    coupon: { type: String, default: null },
    summary: {
      subtotal: Number,
      discount: Number,
      delivery: Number,
      total: Number,
      cashOnDelivery: Boolean,
    },
    status: { type: String, enum: ORDER_STATUSES, default: "pending", index: true },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret: Record<string, unknown>) {
        const { number, lines, customer, address, payment, coupon, summary, status, createdAt } = ret as Record<string, unknown> & { lines: { id: string; qty: number; name: string; price: number }[] };
        // Exactly the fields of the shop's Order type
        return { id: number, lines: lines.map(({ id, qty, name, price }) => ({ id, qty, name, price })), customer, address, payment, coupon, summary, status, placedAt: (createdAt as Date).toISOString() };
      },
    },
  },
);

export type OrderFields = InferSchemaType<typeof orderSchema>;
export const Order = (mongoose.models.Order as mongoose.Model<OrderFields>) ?? mongoose.model("Order", orderSchema);

// Order numbers from a counter, increased atomically (Session 3)
const counterSchema = new Schema({ _id: String, seq: Number });
const Counter = (mongoose.models.Counter as mongoose.Model<{ _id: string; seq: number }>) ?? mongoose.model("Counter", counterSchema);

export async function nextOrderNumber(): Promise<string> {
  const counter = await Counter.findOneAndUpdate({ _id: "order" }, { $inc: { seq: 1 } }, { upsert: true, returnDocument: "after" });
  return `SL-${1000 + counter.seq}`;
}
