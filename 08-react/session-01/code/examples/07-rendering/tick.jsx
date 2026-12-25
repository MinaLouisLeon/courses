// Rendering elements: open http://localhost:5173/tick.html
// Elements are immutable snapshots. To update the screen, render a new element; React changes only what differs.
import { createRoot } from "react-dom/client";

const root = createRoot(document.getElementById("root"));

function tick() {
  const element = (
    <main style={{ fontFamily: "system-ui", padding: "2rem" }}>
      <h1>Flash sale</h1>
      <p>It is <strong>{new Date().toLocaleTimeString("en-EG")}</strong>.</p>
      <p>Open the Elements panel: only the time's text node flashes. The heading is never touched.</p>
    </main>
  );
  root.render(element);
}

tick();
setInterval(tick, 1000);
