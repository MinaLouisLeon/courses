// Reviewed version. The API key now lives on our server, which forwards the request.
import { useEffect, useState } from "react";

const timeAgo = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
function ago(dateString) {
  const days = Math.round((new Date(dateString) - Date.now()) / 86_400_000);
  return timeAgo.format(days, "day");
}

export default function ReviewList({ productId }) {
  const [reviews, setReviews] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/products/${encodeURIComponent(productId)}/reviews`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        return res.json();
      })
      .then((data) => setReviews(data.reviews))
      .catch((e) => {
        if (e.name !== "AbortError") setError("Could not load reviews.");
      });
    return () => controller.abort();
  }, [productId]);

  if (error) return <p role="alert">{error}</p>;

  return (
    <ul>
      {reviews.map((r) => (
        <li key={r.id}>
          <p>{r.text}</p>
          <small>
            {r.author} · {ago(r.date)}
          </small>
        </li>
      ))}
    </ul>
  );
}
