// npm run ssg: Static Site Generation. Render every page ONCE, at build time, to .html files in dist/static/.
// A CDN can serve them with no server code at all.
import { mkdir, writeFile } from "node:fs/promises";
import { prerender } from "react-dom/static";
import { PRODUCTS } from "../src/data/products.ts";
import { ProductPage } from "./ProductPage.tsx";

async function toHtml(element: React.ReactElement) {
  const { prelude } = await prerender(element); // waits for everything, including Suspense boundaries
  return new Response(prelude).text();
}

const body = await toHtml(<ProductPage products={PRODUCTS} renderedAt={`build time (${new Date().toISOString()})`} />);
await mkdir("dist/static", { recursive: true });
await writeFile("dist/static/index.html", `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>ShopLite (SSG)</title></head><body><div id="root">${body}</div></body></html>`);
console.log("Wrote dist/static/index.html. Every visitor gets this same file until the next build.");
