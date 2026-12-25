import { useState } from "react";
import { products } from "./products.js";
// TODO: import your ProductCard component here
// import ProductCard from "./ProductCard.jsx";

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
        {/* TODO: render one ProductCard per product.
            Pass title, price, imageUrl, inStock and onAdd={addToCart}.
            Don't forget the key prop! */}
        <p>Your product cards will appear here.</p>
      </section>
    </main>
  );
}
