// Imagine a heavy charting library here. It's only downloaded when the chart is shown.
const RATINGS = [
  { stars: 5, count: 64 },
  { stars: 4, count: 22 },
  { stars: 3, count: 7 },
  { stars: 2, count: 3 },
  { stars: 1, count: 4 },
];

export default function ReviewsChart() {
  const max = Math.max(...RATINGS.map((r) => r.count));
  return (
    <figure>
      <svg viewBox="0 0 300 130" role="img" aria-label="Ratings: 64 five-star, 22 four-star, 7 three-star, 3 two-star, 4 one-star">
        {RATINGS.map((r, i) => (
          <g key={r.stars} transform={`translate(0 ${i * 26})`}>
            <text x="0" y="16" fontSize="12">{r.stars} ★</text>
            <rect x="34" y="4" height="16" rx="4" width={(r.count / max) * 230} fill="#f28c28" />
            <text x={40 + (r.count / max) * 230} y="16" fontSize="12">{r.count}</text>
          </g>
        ))}
      </svg>
      <figcaption className="hint">100 ratings for the Arc LED desk lamp</figcaption>
    </figure>
  );
}
