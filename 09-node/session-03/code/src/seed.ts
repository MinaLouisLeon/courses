// Fills the products collection from data/products.json:  npm run seed
// Safe to run again: it replaces what's there.
import products from "../data/products.json" with { type: "json" };
import { connect, disconnect } from "./db.ts";
import { Product } from "./models/Product.ts";

export async function seedProducts() {
  await Product.deleteMany({});
  // The JSON uses "id"; the model calls it "slug"
  const docs = await Product.insertMany(products.map(({ id, ...rest }) => ({ slug: id, ...rest })));
  await Product.syncIndexes(); // create the indexes declared in the schema
  return docs.length;
}

if (import.meta.main) {
  // only when run as a script (npm run seed), not when a test imports seedProducts
  await connect();
  console.log(`Seeded ${await seedProducts()} products`);
  await disconnect();
}
