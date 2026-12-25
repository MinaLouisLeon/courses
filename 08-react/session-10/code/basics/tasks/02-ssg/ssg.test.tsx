// @vitest-environment node
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { PRODUCTS } from "../../src/data/products.ts";
import { buildSite, pages, SITE_URL } from "./ssg.tsx";

let out = "";
beforeEach(async () => {
  out = await mkdtemp(join(tmpdir(), "ssg-"));
});
afterEach(() => rm(out, { recursive: true, force: true }));

describe("pages", () => {
  it("has the home page, then one page per product", () => {
    const list = pages();
    expect(list.map((p) => p.path)).toEqual(["/", ...PRODUCTS.map((p) => `/products/${p.id}/`)]);
    expect(list[0].title).toBe("ShopLite");
    expect(list.find((p) => p.path === "/products/lamp/")?.title).toBe("Arc LED desk lamp · ShopLite");
  });
});

describe("buildSite", () => {
  it("writes an index.html for every page, and a sitemap", async () => {
    const files = await buildSite(out);
    expect(files).toEqual(["index.html", ...PRODUCTS.map((p) => `products/${p.id}/index.html`), "sitemap.xml"]);
  });

  it("renders each page into a complete document, with its title and a canonical link", async () => {
    await buildSite(out);
    const html = await readFile(join(out, "products/headphones/index.html"), "utf8");
    expect(html.startsWith("<!doctype html>")).toBe(true);
    expect(html).toContain("<title>Calm H5 noise-cancelling headphones · ShopLite</title>");
    expect(html).toContain(`<link rel="canonical" href="${SITE_URL}/products/headphones/">`);
    expect(html).toContain("<h1>Calm H5 noise-cancelling headphones</h1>");
    expect(html).toContain("Sold out");
  });

  it("lists every page in sitemap.xml with absolute URLs", async () => {
    await buildSite(out);
    const xml = await readFile(join(out, "sitemap.xml"), "utf8");
    expect(xml).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
    expect(xml.match(/<loc>/g)).toHaveLength(PRODUCTS.length + 1);
    expect(xml).toContain(`<loc>${SITE_URL}/products/lamp/</loc>`);
  });
});
