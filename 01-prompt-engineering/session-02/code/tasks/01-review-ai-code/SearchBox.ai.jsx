import { useState, useEffect } from "react";
import { highlight } from "react-text-highlighter-plus";

export default function SearchBox() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  useEffect(() => {
    fetch("https://api.shoplite.dev/search?q=" + query + "&token=" + "eyJhbGciOiJIUzI1NiJ9.admin")
      .then((r) => r.json())
      .then((data) => setResults(data));
    localStorage.setItem("recent", localStorage.getItem("recent") + "," + query);
  }, [query]);

  return (
    <div>
      <input placeholder="Search..." onChange={(e) => setQuery(e.target.value)} />
      {results.map((p) => (
        <div
          onClick={() => (window.location = "/product/" + p.id)}
          dangerouslySetInnerHTML={{ __html: p.name.replace(query, "<mark>" + query + "</mark>") }}
        />
      ))}
    </div>
  );
}
