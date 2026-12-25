// @vitest-environment node
// What the server sends: plain HTML, before any JavaScript runs.
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { PRODUCTS } from "../src/data/products.ts";
import { ProductPage } from "./ProductPage.tsx";

describe("server rendering", () => {
  it("produces HTML with the products in it", () => {
    const html = renderToString(<ProductPage products={PRODUCTS} renderedAt="10:00" />);
    expect(html).toContain("<h1>ShopLite</h1>");
    expect(html).toContain("Arc LED desk lamp");
    expect(html).toMatch(/disabled=""/); // the sold-out headphones
  });
});
