// Task 01: server rendering and hydration. See README.md.
import { App, type PageData } from "./App.tsx";

/** JSON that is safe inside a <script> element. */
export function safeJson(value: unknown): string {
  return JSON.stringify(value); // TODO: escape <, U+2028 and U+2029
}

/** The full HTML document for the page, rendered on the server. */
export function renderPage(data: PageData): string {
  void data; // TODO: renderToString, the root div, the data script, the client script
  void App;
  return "<!doctype html><html><body></body></html>";
}

/** Runs in the browser: attach React to the server's HTML, with the data the server used. */
export function hydrate(container: Element) {
  void container; // TODO: hydrateRoot with window.__DATA__
}

declare global {
  interface Window {
    __DATA__?: PageData;
  }
}
