// Task 01 solution.
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { App, type PageData } from "./App.tsx";

export function safeJson(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c") // "</script>" can't close the tag; "<!--" can't start a comment
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

export function renderPage(data: PageData): string {
  const body = renderToString(<App {...data} />);
  return [
    "<!doctype html>",
    '<html lang="en"><head><meta charset="utf-8"><title>ShopLite</title></head><body>',
    `<div id="root">${body}</div>`,
    `<script>window.__DATA__=${safeJson(data)}</script>`,
    '<script type="module" src="/client.js"></script>',
    "</body></html>",
  ].join("");
}

export function hydrate(container: Element) {
  const data = window.__DATA__;
  if (!data) throw new Error("No server data: window.__DATA__ is missing");
  return hydrateRoot(container, <App {...data} />);
}

declare global {
  interface Window {
    __DATA__?: PageData;
  }
}
