// Homework four, part 2 solution.
import { useState, type FormEvent } from "react";
import { useAddReviewMutation, useGetProductsQuery, useGetReviewsQuery } from "./shopApi.ts";

export function ProductReviews({ productId }: { productId: string }) {
  const { data: reviews, isLoading, error } = useGetReviewsQuery(productId);
  if (isLoading) return <p role="status">Loading reviews…</p>;
  if (error || !reviews) return <p role="alert">{String(error)}</p>;
  const average = reviews.reduce((sum, r) => sum + r.rating, 0) / (reviews.length || 1);
  return (
    <section>
      <h2>Reviews ({reviews.length})</h2>
      {reviews.length === 0 ? (
        <p>No reviews yet.</p>
      ) : (
        <>
          <p>Average {average.toFixed(1)} / 5</p>
          <ul aria-label="Reviews">
            {reviews.map((r) => <li key={r.id}>{r.author}: {r.rating}/5 · {r.text}</li>)}
          </ul>
        </>
      )}
    </section>
  );
}

export function ReviewForm({ productId }: { productId: string }) {
  const [addReview, { isLoading }] = useAddReviewMutation();
  const [author, setAuthor] = useState("");
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await addReview({ productId, author, rating, text }).unwrap();
    setAuthor("");
    setRating(5);
    setText("");
  }

  return (
    <form aria-label="Write a review" onSubmit={handleSubmit}>
      <label>Name <input value={author} onChange={(e) => setAuthor(e.target.value)} required /></label>{" "}
      <label>
        Rating{" "}
        <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
          {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n}</option>)}
        </select>
      </label>{" "}
      <label>Review <textarea value={text} onChange={(e) => setText(e.target.value)} required /></label>{" "}
      <button type="submit" disabled={isLoading}>{isLoading ? "Posting…" : "Post review"}</button>
    </form>
  );
}

export function ReviewsPage() {
  const { data: products, isLoading } = useGetProductsQuery();
  const [productId, setProductId] = useState("lamp");
  if (isLoading || !products) return <p role="status">Loading products…</p>;
  return (
    <>
      <label>
        Product{" "}
        <select value={productId} onChange={(e) => setProductId(e.target.value)}>
          {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
      </label>
      <ProductReviews productId={productId} />
      <ReviewForm productId={productId} />
    </>
  );
}
