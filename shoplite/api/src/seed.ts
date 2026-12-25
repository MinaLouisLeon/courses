// The starting data:  npm run seed
//   - the 6 products from ../data/products.json, shared with the React app (replacing what's there)
//   - an admin account from ADMIN_EMAIL and ADMIN_PASSWORD (created once, never overwritten)
//   - the three starter coupons, if there are no coupons yet (the admin manages them after that)
import products from "../../data/products.json" with { type: "json" };
import { connect, disconnect } from "./db.ts";
import { STARTER_COUPONS } from "./lib/checkout.ts";
import { Coupon } from "./models/Coupon.ts";
import { Product } from "./models/Product.ts";
import { User } from "./models/User.ts";
import { hashPassword } from "./services/passwords.ts";

export async function seedProducts() {
  await Product.deleteMany({});
  await Product.insertMany(products.map(({ id, ...rest }) => ({ slug: id, ...rest })));
  await Product.syncIndexes();
  return products.length;
}

/** Only into an empty collection: re-seeding must not reset the admin's coupons or their usage counts. */
export async function seedCoupons() {
  if ((await Coupon.estimatedDocumentCount()) > 0) return 0;
  await Coupon.insertMany(STARTER_COUPONS);
  await Coupon.syncIndexes();
  return STARTER_COUPONS.length;
}

export async function seedAdmin(email: string, password: string) {
  if (await User.exists({ email: email.toLowerCase() })) return false;
  await User.create({ name: "ShopLite admin", email, passwordHash: await hashPassword(password), role: "admin" });
  return true;
}

async function main() {
  await connect(process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017/shoplite");
  console.log(`Seeded ${await seedProducts()} products`);
  const email = process.env.ADMIN_EMAIL ?? "admin@shoplite.test";
  const created = await seedAdmin(email, process.env.ADMIN_PASSWORD ?? "shoplite-admin");
  console.log(created ? `Created the admin account ${email}` : `The admin account ${email} already exists`);
  const coupons = await seedCoupons();
  console.log(coupons ? `Seeded ${coupons} coupons` : "Coupons already exist: left as they are");
  await disconnect();
}

// Only when run as a script (npm run seed), not when the tests import seedProducts. (No top-level await here:
// Jest compiles this file to CommonJS, which doesn't allow it.)
if (import.meta.main) void main();
