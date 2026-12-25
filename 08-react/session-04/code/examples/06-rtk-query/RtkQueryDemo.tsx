import { useState, type FormEvent } from "react";
import { Provider } from "react-redux";
import { stats } from "../../src/data/api.ts";
import { makeStore, useAddReviewMutation, useGetProductsQuery, useGetReviewsQuery } from "./shopApi.ts";

function Reviews({ productId }: { productId: string }) {
  // isLoading: the first load; isFetching: any request, including refetches
  const { data: reviews = [], isLoading, isFetching, error } = useGetReviewsQuery(productId);
  if (isLoading) return <p role="status">Loading reviews…</p>;
  if (error) return <p role="alert">{String(error)}</p>;
  return (
    <>
      <h3>Reviews ({reviews.length}) {isFetching && <small>· refreshing…</small>}</h3>
      {reviews.length === 0 ? <p>No reviews yet.</p> : (
        <ul>{reviews.map((r) => <li key={r.id}><strong>{r.author}</strong> {r.rating}/5 · {r.text}</li>)}</ul>
      )}
    </>
  );
}

function ReviewForm({ productId }: { productId: string }) {
  const [addReview, { isLoading }] = useAddReviewMutation();
  const [text, setText] = useState("");
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await addReview({ productId, author: "You", rating: 5, text }).unwrap();
    setText("");
  }
  return (
    <form onSubmit={handleSubmit} className="row">
      <label>Your review <input value={text} onChange={(e) => setText(e.target.value)} required /></label>
      <button type="submit" disabled={isLoading}>{isLoading ? "Posting…" : "Post"}</button>
    </form>
  );
}

function Shop() {
  const { data: products = [], isLoading } = useGetProductsQuery();
  const [productId, setProductId] = useState("lamp");
  return (
    <div className="cols">
      <div>
        {isLoading ? <p role="status">Loading products…</p> : (
          <label>Product{" "}
            <select value={productId} onChange={(e) => setProductId(e.target.value)}>
              {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </label>
        )}
        <p className="hint">Switch back to a product you've seen: it shows instantly from the cache. Review requests so far: {stats.reviews}.</p>
        <ReviewForm productId={productId} />
      </div>
      <div>
        <Reviews productId={productId} />
        <Reviews productId={productId} /> {/* the same query twice: one request, shared */}
      </div>
    </div>
  );
}

export function RtkQueryDemo() {
  const [store] = useState(makeStore);
  return <Provider store={store}><Shop /></Provider>;
}
