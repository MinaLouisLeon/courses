import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./examples.css";
import { App } from "./App.tsx";

// StrictMode runs every effect twice when a component mounts (in development only), to show missing cleanups.
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
