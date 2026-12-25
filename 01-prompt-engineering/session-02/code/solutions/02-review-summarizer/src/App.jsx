import { useState } from "react";
import { summarizeReviews } from "./api.js";

const EXAMPLE = {
  product: "Wireless mouse",
  reviews: `- Great mouse, very comfortable for long work days.
- Battery life is amazing, still on the first battery after 6 months.
- The scroll wheel started squeaking after two weeks. Disappointed.
- Perfect size for travel and connects instantly.
- A bit expensive for what it is.
- Clicks are really quiet, my colleagues love it.`,
};

export default function App() {
  const [form, setForm] = useState(EXAMPLE);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      setResult(await summarizeReviews(form));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <h1>Review summariser</h1>
      <p className="sub">Paste customer reviews and get a summary, pros, cons and the overall sentiment.</p>

      <div className="layout">
        <form className="panel" onSubmit={handleSubmit}>
          <label htmlFor="product">Product</label>
          <input id="product" value={form.product} onChange={update("product")} />

          <label htmlFor="reviews">Reviews (one per line)</label>
          <textarea id="reviews" rows={10} value={form.reviews} onChange={update("reviews")} />

          <button type="submit" disabled={loading}>
            {loading ? "Summarising…" : "Summarise"}
          </button>
        </form>

        <section className="panel" aria-live="polite">
          {error && <p className="error" role="alert">{error}</p>}
          {!error && !result && <p className="muted">The summary will appear here.</p>}
          {result && !error && (
            <>
              <span className={`badge ${result.sentiment}`}>{result.sentiment}</span>
              <p>{result.summary}</p>
              <h3>Pros</h3>
              <ul>{result.pros.map((p) => <li key={p}>{p}</li>)}</ul>
              <h3>Cons</h3>
              {result.cons.length ? <ul>{result.cons.map((c) => <li key={c}>{c}</li>)}</ul> : <p className="muted">None mentioned</p>}
              <p className="meta">
                {result.meta.provider} · {result.meta.model} · attempts: {result.meta.attempts}
              </p>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
