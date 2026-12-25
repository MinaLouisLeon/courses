// Product reviews: one per customer per product (a unique index), each updating the product's average.
import mongoose, { Schema, type InferSchemaType } from "mongoose";
import { Product } from "./Product.ts";

const reviewSchema = new Schema(
  {
    product: { type: String, required: true, index: true }, // the product's public id (slug)
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true }, // a copy: the name shown with the review
    rating: { type: Number, required: true, min: 1, max: 5 },
    text: { type: String, default: "", maxlength: 1000 },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret: Record<string, unknown>) {
        const { _id, name, rating, text, createdAt } = ret;
        return { id: String(_id), name, rating, text, createdAt };
      },
    },
  },
);
reviewSchema.index({ product: 1, user: 1 }, { unique: true }); // a second review from the same customer → E11000 → 409

export type ReviewFields = InferSchemaType<typeof reviewSchema>;
export const Review = (mongoose.models.Review as mongoose.Model<ReviewFields>) ?? mongoose.model("Review", reviewSchema);

/** Recalculates a product's rating from its reviews, in the database (an aggregation). */
export async function updateRating(slug: string): Promise<{ average: number; count: number }> {
  const [row] = await Review.aggregate<{ average: number; count: number }>([
    { $match: { product: slug } },
    { $group: { _id: null, average: { $avg: "$rating" }, count: { $sum: 1 } } },
  ]);
  const rating = { average: row ? Math.round(row.average * 10) / 10 : 0, count: row?.count ?? 0 };
  await Product.updateOne({ slug }, { $set: { rating } });
  return rating;
}
