// 04 · CRUD with Mongoose: create, read, update, delete:  npm run example 04
import { connect, disconnect } from "./connect.ts";
import { Product } from "../src/models/Product.ts";
import { seedProducts } from "../src/seed.ts";

await connect("shoplite_crud_example");
await seedProducts(); // the 6 ShopLite products

// CREATE
const lamp = await Product.create({ slug: "lamp-mini", name: "Arc mini lamp", category: "Accessories", price: 450, short: "A small lamp." });
console.log("created:", lamp.slug, lamp._id.toHexString(), lamp.createdAt);

// READ: filters with operators, projections, sorting, paging, counting
const cheap = await Product.find({ price: { $lte: 900 }, stock: { $gt: 0 } }).select("slug price -_id").sort({ price: 1 });
console.log("in stock, 900 or less:", cheap.map((p) => `${p.slug} ${p.price}`));
console.log("audio or bags:", (await Product.find({ category: { $in: ["Audio", "Bags"] } })).map((p) => p.slug));
console.log("name contains 'lamp':", (await Product.find({ name: /lamp/i })).map((p) => p.slug));
console.log("page 2 of 3:", (await Product.find().sort({ price: 1 }).skip(3).limit(3)).map((p) => p.slug));
console.log("count in stock:", await Product.countDocuments({ stock: { $gt: 0 } }));
const one = await Product.findOne({ slug: "hub" }).lean(); // lean(): a plain object, faster, no methods or save()
console.log("lean:", one?.name, "is a document?", one instanceof Product);

// UPDATE: on the server, without loading the document. $set, $inc, $push… are atomic
await Product.updateOne({ slug: "lamp" }, { $inc: { stock: -2 } });
const updated = await Product.findOneAndUpdate({ slug: "hub" }, { $set: { price: 850 } }, { returnDocument: "after", runValidators: true });
console.log("hub price:", updated?.price, "| lamp stock:", (await Product.findOne({ slug: "lamp" }))?.stock);

// UPDATE: load, change, save (runs every validator and middleware)
const mouse = (await Product.findOne({ slug: "mouse" }))!;
mouse.stock += 10;
await mouse.save();

// DELETE
console.log("deleted:", (await Product.deleteOne({ slug: "lamp-mini" })).deletedCount);
console.log("left:", await Product.countDocuments());

await Product.collection.drop();
await disconnect();
