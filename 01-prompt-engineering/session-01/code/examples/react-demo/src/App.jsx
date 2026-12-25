import ProductList from "./ProductList.jsx";
import { products } from "./products.js";

export default function App() {
  return (
    <main>
      <h1>Products</h1>
      <p>Open DevTools → Console to see the warning.</p>
      <ProductList products={products} />
    </main>
  );
}
