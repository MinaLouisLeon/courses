// What the JSX in JsxBasics turns into. Vite (with Oxc) does this for every .jsx file.
// <h3 className="title">{name}</h3>  →  jsx("h3", { className: "title", children: name })
import { createElement } from "react";
import { jsx, jsxs } from "react/jsx-runtime";

export function compiledWithRuntime(name) {
  // The automatic runtime (React 17+): jsx() for one child, jsxs() for several
  return jsxs("article", {
    className: "card",
    children: [jsx("h3", { children: name }), jsx("p", { className: "price", children: "650 EGP" })],
  });
}

export function compiledClassic(name) {
  // The classic runtime: React.createElement(type, props, ...children). You may still see it in older code.
  return createElement("article", { className: "card" }, createElement("h3", null, name), createElement("p", { className: "price" }, "650 EGP"));
}
