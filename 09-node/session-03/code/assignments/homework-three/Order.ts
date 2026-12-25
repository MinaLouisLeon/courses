// Homework three, part 1: the Order model.
//   number     "SL-1001", "SL-1002"…: required, unique
//   lines      an array of { product (ObjectId, ref "Product"), productId (the slug), name, price, qty (1–5) },
//              at least one line. name and price are COPIES, so the order doesn't change when the product does
//   customer   { fullName (required), mobile (required) }
//   governorate, subtotal, delivery, total, status ("pending" | "packed" | "shipped" | "delivered" | "cancelled",
//              default "pending"), timestamps
//   toJSON:    id instead of _id, no __v; lines without their own _id
import mongoose, { Schema } from "mongoose";

const orderSchema = new Schema({
  number: { type: String },
  // TODO: the other fields
});

export const Order = mongoose.models.Order ?? mongoose.model("Order", orderSchema);

// Given: order numbers from a counter document, increased atomically ({ _id: "order", seq: 1, 2, 3… })
const counterSchema = new Schema({ _id: String, seq: Number });
const Counter = (mongoose.models.Counter as mongoose.Model<{ _id: string; seq: number }>) ?? mongoose.model("Counter", counterSchema);

export async function nextOrderNumber(): Promise<string> {
  const counter = await Counter.findOneAndUpdate({ _id: "order" }, { $inc: { seq: 1 } }, { upsert: true, returnDocument: "after" });
  return `SL-${1000 + counter.seq}`;
}
