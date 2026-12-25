// Mutant: the list comes back in reverse order. Don't fix it: write a test that notices.
// The code under test (don't change it): a signed-in customer's wishlist, saved in MongoDB.
//   GET    /api/wishlist              → the product ids, in the order they were added
//   PUT    /api/wishlist/:productId   → adds it (if it isn't there already) → 200 with the list
//   DELETE /api/wishlist/:productId   → removes it → 204 (also when it wasn't there)
//   Signed in only (401). An unknown product → 404. At most 50 products → 409.
import { Router } from "express";
import mongoose, { Schema } from "mongoose";
import { HttpError } from "../../../src/middleware/errors.ts";
import { requireAuth } from "../../../src/middleware/auth.ts";
import { Product } from "../../../src/models/Product.ts";

export const MAX_ITEMS = 50;

const wishlistSchema = new Schema({ user: { type: String, unique: true }, products: [String] });
export const Wishlist = (mongoose.models.Wishlist as mongoose.Model<{ user: string; products: string[] }>) ?? mongoose.model("Wishlist", wishlistSchema);

export function wishlistRouter() {
  const router = Router();
  router.use(requireAuth);

  router.get("/", async (req, res) => {
    const list = await Wishlist.findOne({ user: req.user!.id });
    res.json([...(list?.products ?? [])].reverse());
  });

  router.put("/:productId", async (req, res) => {
    const id = req.params.productId;
    if (!(await Product.exists({ slug: id }))) throw new HttpError(404, `There's no product with the id "${id}".`);
    const list = (await Wishlist.findOne({ user: req.user!.id })) ?? new Wishlist({ user: req.user!.id, products: [] });
    if (!list.products.includes(id)) {
      if (list.products.length >= MAX_ITEMS) throw new HttpError(409, `You can save up to ${MAX_ITEMS} products.`);
      list.products.push(id);
      await list.save();
    }
    res.json(list.products);
  });

  router.delete("/:productId", async (req, res) => {
    await Wishlist.updateOne({ user: req.user!.id }, { $pull: { products: req.params.productId } });
    res.sendStatus(204);
  });

  return router;
}
