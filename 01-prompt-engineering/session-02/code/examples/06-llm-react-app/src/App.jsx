import { useState } from "react";
import { describeProduct } from "./api.js";

const EXAMPLE = {
  name: "Wireless mouse",
  facts: "- Silent clicks\n- 18-month battery life\n- Works with Windows and macOS\n- USB-C receiver",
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
      setResult(await describeProduct(form));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <h1>Product description generator</h1>
      <p className="sub">React → our API → an LLM. The prompt and the API key stay on the server.</p>

      <div className="layout">
        <form className="panel" onSubmit={handleSubmit}>
          <label htmlFor="name">Product name</label>
          <input id="name" value={form.name} onChange={update("name")} />

          <label htmlFor="facts">Facts (one per line)</label>
          <textarea id="facts" value={form.facts} onChange={update("facts")} />

          <button type="submit" disabled={loading}>
            {loading ? "Generating…" : "Generate copy"}
          </button>
        </form>

        <section className="panel" aria-live="polite">
          {error && <p className="error" role="alert">{error}</p>}
          {!error && !result && <p className="muted">The generated copy will appear here.</p>}
          {result && !error && (
            <>
              <h2>{result.tagline}</h2>
              <p>{result.description}</p>
              <ul className="chips">
                {result.keywords.map((k) => <li key={k}>{k}</li>)}
              </ul>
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
