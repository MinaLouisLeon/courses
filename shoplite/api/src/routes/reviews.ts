// /api/products/:id/reviews: anyone reads them; signed-in customers write one per product.
import { Router } from "express";
import { HttpError } from "../middleware/errors.ts";
import { requireAuth, requireRole } from "../middleware/auth.ts";
import { validate } from "../middleware/validate.ts";
import { Product } from "../models/Product.ts";
import { Review, updateRating } from "../models/Review.ts";
import { User } from "../models/User.ts";
import { idParams, reviewInput, type IdParams } from "../schemas.ts";

export function reviewsRouter() {
  const router = Router({ mergeParams: true }); // see :id from the parent path

  async function productOr404(id: string) {
    if (!(await Product.exists({ slug: id }))) throw new HttpError(404, `There's no product with the id "${id}".`);
  }

  router.get("/", validate({ params: idParams }), async (req, res) => {
    const { id } = req.params as IdParams;
    await productOr404(id);
    res.json(await Review.find({ product: id }).sort({ createdAt: -1 }).limit(50));
  });

  router.post("/", requireAuth, requireRole("customer"), validate({ params: idParams, body: reviewInput }), async (req, res) => {
    const { id } = req.params as IdParams;
    await productOr404(id);
    const user = await User.findById(req.user!.id);
    if (!user) throw new HttpError(401, "Please sign in again.");
    if (await Review.exists({ product: id, user: user._id })) {
      throw new HttpError(409, "You've already reviewed this product.", { rating: "Already reviewed" });
    }
    const review = await Review.create({ product: id, user: user._id, name: user.name, ...req.body }); // the unique index catches a race
    const rating = await updateRating(id);
    res.status(201).location(`/api/products/${id}/reviews/${review.id}`).json({ review, rating });
  });

  return router;
}
