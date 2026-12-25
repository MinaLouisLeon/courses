// 05 · Relationships: embed or reference? And populate():  npm run example 05
import mongoose, { Schema, Types } from "mongoose";
import { connect, disconnect } from "./connect.ts";
import { Product } from "../src/models/Product.ts";
import { seedProducts } from "../src/seed.ts";

// An order EMBEDS its lines (they belong to it and are always read with it) and its address (a snapshot), and
// REFERENCES products by _id (they live on their own and change: stock, price)
const orderSchema = new Schema({
  number: { type: String, required: true, unique: true },
  lines: [
    {
      product: { type: Schema.Types.ObjectId, ref: "Product", required: true }, // a reference
      name: String, // a copy of the name and price at the time of ordering: the order mustn't change later
      price: Number,
      qty: { type: Number, min: 1, max: 5 },
    },
  ],
  address: { governorate: String, city: String, street: String }, // a sub-document
  total: Number,
});
const Order = mongoose.model("ExampleOrder", orderSchema);

await connect("shoplite_relations_example");
await seedProducts();
const [lamp, hub] = await Promise.all([Product.findOne({ slug: "lamp" }), Product.findOne({ slug: "hub" })]);

const order = await Order.create({
  number: "SL-1001",
  lines: [
    { product: lamp!._id, name: lamp!.name, price: lamp!.price, qty: 2 },
    { product: hub!._id, name: hub!.name, price: hub!.price, qty: 1 },
  ],
  address: { governorate: "Alexandria", city: "Smouha", street: "14 Victor Emmanuel" },
  total: 2 * lamp!.price + hub!.price,
});
console.log("stored lines:", order.lines.map((l) => ({ product: (l.product as Types.ObjectId).toHexString(), qty: l.qty })));

// populate() replaces the ids with the documents they point to (a second query, done by Mongoose)
const full = await Order.findOne({ number: "SL-1001" }).populate("lines.product", "slug stock");
console.log("populated:", full!.lines.map((l) => ({ slug: (l.product as unknown as { slug: string }).slug, stockNow: (l.product as unknown as { stock: number }).stock, priceThen: l.price })));

// An aggregation can join too ($lookup), and compute: units sold per product
const sold = await Order.aggregate([{ $unwind: "$lines" }, { $group: { _id: "$lines.name", units: { $sum: "$lines.qty" } } }, { $sort: { units: -1 } }]);
console.log("units sold:", sold);

await Order.collection.drop();
await Product.collection.drop();
await disconnect();
