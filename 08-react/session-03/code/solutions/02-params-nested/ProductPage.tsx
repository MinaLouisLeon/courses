// Task 02, part 1 solution: a route parameter.
import { Link, useParams } from "react-router";
import { formatEGP, PRODUCTS } from "../../src/data/products.ts";

export function ProductPage() {
  const { productId } = useParams<{ productId: string }>();
  const product = PRODUCTS.find((p) => p.id === productId);

  if (!product) {
    return (
      <>
        <h1>Product not found</h1>
        <p>We don't sell “{productId}”.</p>
        <Link to="/products">Back to products</Link>
      </>
    );
  }

  return (
    <>
      <h1>{product.name}</h1>
      <p className="price">{formatEGP(product.price)}</p>
      <Link to="/products">Back to products</Link>
    </>
  );
}
