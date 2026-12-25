import { useEffect, useState } from "react";

const RECENT_KEY = "recentSearches";

function Highlight({ text, term }) {
  if (!term) return text;
  const parts = text.split(new RegExp(`(${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "ig"));
  return parts.map((part, i) => (part.toLowerCase() === term.toLowerCase() ? <mark key={i}>{part}</mark> : part));
}

function saveRecent(term) {
  const recent = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]");
  const next = [term, ...recent.filter((t) => t !== term)].slice(0, 5);
  localStorage.setItem(RECENT_KEY, JSON.stringify(next));
}

export default function SearchBox() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState("idle"); // idle | loading | error

  useEffect(() => {
    const term = query.trim();
    if (!term) {
      setResults([]);
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(() => {
      setStatus("loading");
      fetch(`/api/search?q=${encodeURIComponent(term)}`, { signal: controller.signal })
        .then((res) => {
          if (!res.ok) throw new Error(res.status);
          return res.json();
        })
        .then((data) => {
          setResults(data);
          setStatus("idle");
        })
        .catch((e) => {
          if (e.name !== "AbortError") setStatus("error");
        });
    }, 300); // debounce
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  return (
    <form role="search" onSubmit={(e) => { e.preventDefault(); if (query.trim()) saveRecent(query.trim()); }}>
      <label htmlFor="search">Search products</label>
      <input id="search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
      {status === "loading" && <p>Searching…</p>}
      {status === "error" && <p role="alert">Search failed. Please try again.</p>}
      <ul>
        {results.map((p) => (
          <li key={p.id}>
            <a href={`/product/${encodeURIComponent(p.id)}`}>
              <Highlight text={p.name} term={query.trim()} />
            </a>
          </li>
        ))}
      </ul>
    </form>
  );
}
