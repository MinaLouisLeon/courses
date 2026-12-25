// How each URL is rendered. ssr: true runs a server; prerender lists the pages to build as static HTML.
import type { Config } from "@react-router/dev/config";
import { PRODUCTS } from "./app/data/products.ts";

export default {
  ssr: true, // pages not in the prerender list are rendered on the server, on every request
  async prerender() {
    // SSG: rendered once at build time, served as files. The home page is left out on purpose: it shows live stock.
    return ["/about", ...PRODUCTS.map((p) => `/products/${p.id}`)];
  },
} satisfies Config;
