// Homework four, part 2: components that use the generated hooks.
import { useState, type FormEvent } from "react";
import { useAddReviewMutation, useGetProductsQuery, useGetReviewsQuery } from "./shopApi.ts";

/**
 * useGetReviewsQuery(productId)
 *   loading: <p role="status">Loading reviews…</p>        error: <p role="alert">{error}</p>
 *   <h2>Reviews (2)</h2>
 *   none: <p>No reviews yet.</p>
 *   otherwise: <p>Average 4.5 / 5</p> (one decimal) and <ul aria-label="Reviews"> <li>{author}: {rating}/5 · {text}</li> … </ul>
 */
export function ProductReviews({ productId }: { productId: string }) {
  // TODO
  void productId; void useGetReviewsQuery;
  return null;
}

/**
 * <form aria-label="Write a review">
 *   <label>Name <input></label>  <label>Rating <select> 5, 4, 3, 2, 1 (starts at 5)</select></label>
 *   <label>Review <textarea></label>
 *   <button type="submit">Post review</button>   (disabled, "Posting…", while the mutation runs)
 * On submit: addReview({ productId, author, rating, text }).unwrap(), then empty the fields.
 */
export function ReviewForm({ productId }: { productId: string }) {
  // TODO
  void productId; void useAddReviewMutation; void useState;
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => event.preventDefault();
  void handleSubmit;
  return null;
}

/**
 * <label>Product <select> one option per product from useGetProductsQuery (value = id), starting at "lamp" </select></label>
 * then <ProductReviews> and <ReviewForm> for the chosen product.
 * While the products load: <p role="status">Loading products…</p>
 */
export function ReviewsPage() {
  // TODO
  void useGetProductsQuery;
  return null;
}
