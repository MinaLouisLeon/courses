// A product's reviews (milestone 7): the average from the API, the latest reviews, and a form for signed-in customers.
import { useState, type FormEvent } from "react";
import { Link, useLocation } from "react-router";
import { toProblem, useAddReviewMutation, useGetReviewsQuery } from "../../app/api.ts";
import { useAppSelector } from "../../app/hooks.ts";
import { ErrorAlert } from "../../components/Status.tsx";
import type { Product } from "../../lib/types.ts";
import { selectUser } from "../auth/authSlice.ts";

const stars = (n: number) => "★".repeat(Math.round(n)) + "☆".repeat(5 - Math.round(n));
const dateFormat = new Intl.DateTimeFormat("en-EG", { dateStyle: "medium" });

export function Reviews({ product }: { product: Product }) {
  const { data: reviews = [], isLoading } = useGetReviewsQuery(product.id);
  const user = useAppSelector(selectUser);
  const location = useLocation();
  const rating = product.rating;

  return (
    <section className="mt-5" aria-labelledby="reviews">
      <h2 id="reviews">Reviews</h2>
      {rating && rating.count > 0 ? (
        <p className="lead">
          <span aria-hidden="true" className="text-warning">{stars(rating.average)}</span>{" "}
          {rating.average.toFixed(1)} out of 5, from {rating.count} {rating.count === 1 ? "review" : "reviews"}
        </p>
      ) : (
        !isLoading && <p>No reviews yet.</p>
      )}
      {reviews.length > 0 && (
        <ul className="list-unstyled vstack gap-3 mb-4">
          {reviews.map((r) => (
            <li key={r.id} className="border-bottom pb-3">
              <p className="mb-1">
                <span className="text-warning" aria-label={`${r.rating} out of 5`}>{stars(r.rating)}</span>{" "}
                <strong>{r.name}</strong> <span className="text-body-secondary small">{dateFormat.format(new Date(r.createdAt))}</span>
              </p>
              {r.text && <p className="mb-0">{r.text}</p>}
            </li>
          ))}
        </ul>
      )}
      {!user ? (
        <p><Link to={`/login?next=${encodeURIComponent(location.pathname)}`}>Sign in</Link> to write a review.</p>
      ) : user.role === "customer" ? (
        <ReviewForm productId={product.id} />
      ) : null}
    </section>
  );
}

function ReviewForm({ productId }: { productId: string }) {
  const [rating, setRating] = useState(0);
  const [text, setText] = useState("");
  const [add, { isLoading, isSuccess, error }] = useAddReviewMutation();
  const problem = error ? toProblem(error) : null;
  // One review per customer: the API answers 409 to a second one, and the form says so
  if (isSuccess) return <p className="alert alert-success">Thank you for your review.</p>;

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (rating === 0) return document.getElementById("r-5")?.focus();
    try {
      await add({ id: productId, rating, text: text.trim() }).unwrap();
    } catch {
      // shown below
    }
  }
  return (
    <form onSubmit={submit} className="card card-body" style={{ maxWidth: "40rem" }}>
      <h3 className="h5">Write a review</h3>
      {problem && <ErrorAlert>{problem.message}</ErrorAlert>}
      <fieldset className="mb-3">
        <legend className="form-label fs-6">Your rating</legend>
        <div className="d-flex gap-3 flex-wrap">
          {[5, 4, 3, 2, 1].map((n) => (
            <div className="form-check" key={n}>
              <input className="form-check-input" type="radio" name="rating" id={`r-${n}`} checked={rating === n} onChange={() => setRating(n)} />
              <label className="form-check-label" htmlFor={`r-${n}`}>{n} {n === 1 ? "star" : "stars"}</label>
            </div>
          ))}
        </div>
      </fieldset>
      <label htmlFor="r-text" className="form-label">Your review (optional)</label>
      <textarea id="r-text" className="form-control mb-3" rows={3} maxLength={1000} value={text} onChange={(e) => setText(e.target.value)} />
      <button type="submit" className="btn btn-primary align-self-start" disabled={isLoading || rating === 0}>Post review</button>
    </form>
  );
}
