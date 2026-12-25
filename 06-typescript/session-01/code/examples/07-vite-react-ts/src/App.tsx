import { useState } from "react";
import { ProductCard } from "./ProductCard.tsx";
import type { Product } from "./types.ts";

const PRODUCTS: Product[] = [
  { id: "mouse", name: "Glide M2 wireless mouse", price: 350, was: null, stock: 42 },
  { id: "lamp", name: "Arc LED desk lamp", price: 650, was: 750, stock: 8 },
  { id: "headphones", name: "Calm H5 noise-cancelling headphones", price: 2300, was: null, stock: 0 },
];

export default function App() {
  const [cart, setCart] = useState<string[]>([]);   // the type of the state: an array of product ids

  return (
    <main>
      <h1>ShopLite</h1>
      <p role="status">Cart: {cart.length} items</p>
      <div className="grid">
        {PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} onAdd={(id) => setCart([...cart, id])} />
        ))}
      </div>
    </main>
  );
}
