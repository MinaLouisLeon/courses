// The entry point: create a root in #root and render the app into it.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./examples.css";
import { App } from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
