// Two example apps share this page: the declarative one at /, and the data-router one at /data.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./examples.css";
import { DeclarativeApp } from "./declarative/App.tsx";
import { DataApp } from "./data-router/DataApp.tsx";

const isDataApp = window.location.pathname.startsWith("/data");

createRoot(document.getElementById("root")!).render(
  <StrictMode>{isDataApp ? <DataApp /> : <DeclarativeApp />}</StrictMode>,
);
