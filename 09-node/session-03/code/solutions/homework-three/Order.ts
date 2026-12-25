// Homework three, solution: the Order model
import mongoose, { Schema, type InferSchemaType } from "mongoose";

const lineSchema = new Schema(
  {
    product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    productId: { type: String, required: true }, // the slug, for the shop
    name: { type: String, required: true }, // copies: the order keeps what the customer saw
    price: { type: Number, required: true, min: 1 },
    qty: { type: Number, required: true, min: 1, max: 5 },
  },
  { _id: false }, // lines don't need their own ids
);

const orderSchema = new Schema(
  {
    number: { type: String, required: true, unique: true },
    lines: { type: [lineSchema], validate: { validator: (lines: unknown[]) => lines.length > 0, message: "An order needs at least one line" } },
    customer: {
      fullName: { type: String, required: true, trim: true },
      mobile: { type: String, required: true, trim: true },
    },
    governorate: { type: String, required: true },
    subtotal: { type: Number, required: true, min: 0 },
    delivery: { type: Number, required: true, min: 0 },
    total: { type: Number, required: true, min: 0 },
    status: { type: String, enum: ["pending", "packed", "shipped", "delivered", "cancelled"], default: "pending" },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret: Record<string, unknown>) {
        ret.id = String(ret._id);
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  },
);

export type OrderFields = InferSchemaType<typeof orderSchema>;
export const Order = (mongoose.models.Order as mongoose.Model<OrderFields>) ?? mongoose.model("Order", orderSchema);

// Order numbers come from a counter document, increased atomically: { _id: "order", seq: 1001, 1002… }
const counterSchema = new Schema({ _id: String, seq: Number });
const Counter = (mongoose.models.Counter as mongoose.Model<{ _id: string; seq: number }>) ?? mongoose.model("Counter", counterSchema);

export async function nextOrderNumber(): Promise<string> {
  const counter = await Counter.findOneAndUpdate({ _id: "order" }, { $inc: { seq: 1 } }, { upsert: true, returnDocument: "after" });
  return `SL-${1000 + counter.seq}`;
}
