// 02 · MongoDB without Mongoose: the official driver, which Mongoose uses underneath:  npm run example 02
// Documents are plain objects. There's no schema: the database accepts whatever you give it.
import mongoose from "mongoose";
import { connect, disconnect } from "./connect.ts";

await connect();
const products = mongoose.connection.db!.collection("driver_demo"); // a collection is like a table

await products.deleteMany({});
const { insertedId } = await products.insertOne({ slug: "lamp", name: "Arc LED desk lamp", price: 650, stock: 8 });
console.log("inserted _id:", insertedId.toHexString()); // an ObjectId: 12 bytes, includes the creation time

await products.insertMany([
  { slug: "mouse", name: "Glide M2 wireless mouse", price: 350, stock: 42 },
  { slug: "hub", name: "7-in-1 USB-C hub", price: "900", stock: 30 }, // oops: a string price. Nothing stops it.
]);

console.log("price < 700:", await products.find({ price: { $lt: 700 } }, { projection: { _id: 0, slug: 1, price: 1 } }).toArray());
await products.updateOne({ slug: "lamp" }, { $inc: { stock: -1 }, $set: { updatedAt: new Date() } });
console.log("lamp after $inc:", await products.findOne({ slug: "lamp" }, { projection: { _id: 0, slug: 1, stock: 1 } }));
console.log("deleted:", (await products.deleteOne({ slug: "mouse" })).deletedCount);
console.log("the hub's price is a", typeof (await products.findOne({ slug: "hub" }))?.price, ": this is what schemas are for");

await products.drop();
await disconnect();
