// Task 02 solution.
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import type { ReactElement } from "react";
import { prerender } from "react-dom/static";
import { PRODUCTS } from "../../src/data/products.ts";
import { HomePage, ProductPage } from "./pages.tsx";

export const SITE_URL = "https://shoplite.example";

export interface Page {
  path: string;
  title: string;
  element: ReactElement;
}

export function pages(): Page[] {
  return [
    { path: "/", title: "ShopLite", element: <HomePage products={PRODUCTS} /> },
    ...PRODUCTS.map((p) => ({ path: `/products/${p.id}/`, title: `${p.name} · ShopLite`, element: <ProductPage product={p} /> })),
  ];
}

const escapeHtml = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

async function renderHtml(page: Page) {
  const { prelude } = await prerender(page.element);
  const body = await new Response(prelude).text();
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${escapeHtml(page.title)}</title>` +
    `<link rel="canonical" href="${SITE_URL}${page.path}"></head><body>${body}</body></html>`;
}

export async function buildSite(outDir: string): Promise<string[]> {
  const written: string[] = [];
  for (const page of pages()) {
    const file = join(page.path.slice(1), "index.html"); // "/products/lamp/" → products/lamp/index.html
    await mkdir(dirname(join(outDir, file)), { recursive: true });
    await writeFile(join(outDir, file), await renderHtml(page));
    written.push(file);
  }
  const urls = pages().map((p) => `  <url><loc>${SITE_URL}${p.path}</loc></url>`).join("\n");
  await writeFile(join(outDir, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  written.push("sitemap.xml");
  return written;
}
