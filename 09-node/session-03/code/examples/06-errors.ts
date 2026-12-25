// 06 · Database errors, and what an API should answer:  npm run example 06
import mongoose from "mongoose";
import { connect, disconnect } from "./connect.ts";
import { Product } from "../src/models/Product.ts";
import { seedProducts } from "../src/seed.ts";
import { fromDatabase } from "../src/middleware/errors.ts";

async function attempt(label: string, fn: () => Promise<unknown>) {
  try {
    await fn();
    console.log(`${label}: ok`);
  } catch (error) {
    const http = fromDatabase(error);
    console.log(`${label}: ${(error as Error).name} → ${http ? `${http.status} ${http.message} ${JSON.stringify(http.fields)}` : "not a client error: the error handler answers 503 or 500"}`);
  }
}

await connect("shoplite_errors_example");
await seedProducts();

// 1. ValidationError: the document breaks the schema's rules → 400 with one message per field
await attempt("invalid product", () => Product.create({ slug: "x", name: "Ab", category: "Bags", price: -5, short: "s" }));

// 2. CastError: a value that can't become the right type, often a malformed ObjectId in a URL → 400
await attempt("malformed _id", () => Product.findById("not-an-object-id"));

// 3. Duplicate key (E11000): a unique index says no → 409 Conflict
await attempt("duplicate slug", () => Product.create({ slug: "lamp", name: "Another lamp", category: "Accessories", price: 100, short: "Again" }));

// 4. Updates skip validators unless you ask: this succeeds and stores a negative stock!
await attempt("update without runValidators", () => Product.updateOne({ slug: "hub" }, { stock: -3 }));
await attempt("update with runValidators", () => Product.updateOne({ slug: "hub" }, { stock: -3 }, { runValidators: true }));

// 5. Not found isn't an error to MongoDB: it's null. The route decides it's a 404.
console.log("findOne for 'sofa':", await Product.findOne({ slug: "sofa" }));

// 6. The database is down: queries wait (bufferCommands) and then fail. The API answers 503.
await Product.collection.drop();
await disconnect();
mongoose.set("bufferTimeoutMS", 1000);
await attempt("query while disconnected", () => Product.findOne({ slug: "lamp" }));
