// Given: the page. Don't change this file.
import { useState } from "react";
import { formatEGP, type Product } from "../../src/data/products.ts";

export interface PageData {
  products: Product[];
  user: string;
}

export function App({ products, user }: PageData) {
  const [cart, setCart] = useState(0);
  return (
    <main>
      <h1>Welcome, {user}</h1>
      <p>Cart: <output aria-label="Cart">{cart}</output></p>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name} · {formatEGP(p.price)} <button type="button" onClick={() => setCart((n) => n + 1)}>Add {p.name}</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
