import { useState } from "react";

// Conditional rendering preview, and what render/commit mean
export function RenderingDemo() {
  const [count, setCount] = useState(0);
  console.log("RenderingDemo rendered with count =", count); // runs on every render (twice in StrictMode)
  return (
    <div className="cols">
      <div className="card">
        <h3>Render, then commit</h3>
        <p>Click and watch the console: React calls the component again (render), compares the result with the last one,
          and changes only the text in the DOM (commit).</p>
        <button type="button" onClick={() => setCount(count + 1)}>Re-render ({count})</button>
      </div>
      <div className="card">
        <h3>root.render() by hand</h3>
        <p>Open <a href="/tick.html">tick.html</a>: a new element every second with <code>root.render()</code>.</p>
      </div>
    </div>
  );
}
