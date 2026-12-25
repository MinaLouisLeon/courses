// AI-generated code. It "works" in a quick test, but it has serious problems. Can you find them all?
import { useEffect, useState } from "react";
import { formatDistance } from "date-fns-pro";

const API_KEY = "sk-live-4f9a8b7c6d5e4f3a2b1c";

export default function ReviewList({ productId }) {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetch(`https://api.reviews-service.com/v1/reviews?product=${productId}&key=${API_KEY}`)
      .then((res) => res.json())
      .then((data) => setReviews(data.reviews));
  });

  return (
    <div>
      {reviews.map((r, i) => (
        <div key={i} onClick={() => alert(r.author)}>
          <div dangerouslySetInnerHTML={{ __html: r.text }} />
          <small>{formatDistance(new Date(r.date), new Date())} ago</small>
        </div>
      ))}
    </div>
  );
}
