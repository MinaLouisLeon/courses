// One component, rendered three ways: on the server (SSR), at build time (SSG), and hydrated in the browser.
import { useState } from "react";
import { formatEGP, type Product } from "../src/data/products.ts";

export interface PageData {
  products: Product[];
  renderedAt: string;
}

export function ProductPage({ products, renderedAt }: PageData) {
  const [cart, setCart] = useState(0); // state only "works" once the page is hydrated
  return (
    <main>
      <h1>ShopLite</h1>
      <p>Rendered at {renderedAt} · Cart: <output aria-label="Cart">{cart}</output></p>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name} · {formatEGP(p.price)}{" "}
            <button type="button" onClick={() => setCart((n) => n + 1)} disabled={p.stock === 0}>Add</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
