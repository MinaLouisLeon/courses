import { useState } from "react";
import { products } from "./products.js";
import ProductCard from "./ProductCard.jsx";

export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const addToCart = () => setCartCount((n) => n + 1);

  return (
    <main>
      <header className="header">
        <h1>ShopLite</h1>
        <span className="cart">Cart: {cartCount}</span>
      </header>

      <section className="grid">
        {products.map((p) => (
          <ProductCard
            key={p.id}
            title={p.title}
            price={p.price}
            imageUrl={p.imageUrl}
            inStock={p.inStock}
            onAdd={addToCart}
          />
        ))}
      </section>
    </main>
  );
}
