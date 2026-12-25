// A route parameter: /products/:productId → useParams().productId
import { Link, useNavigate, useParams } from "react-router";
import { formatEGP, PRODUCTS } from "../../../src/data/products.ts";

export function ProductPage() {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const product = PRODUCTS.find((p) => p.id === productId);

  if (!product) {
    return (
      <>
        <h1>Product not found</h1>
        <p>We don't sell “{productId}”. <Link to="/products">See all products</Link></p>
      </>
    );
  }

  return (
    <article>
      {/* navigate(-1): one step back in the history, like the browser's Back button */}
      <button type="button" onClick={() => navigate(-1)}>← Back</button>
      <h1>{product.name}</h1>
      <img src={`/images/products/${product.id}-800.jpg`} alt={product.name} width={800} height={600} style={{ maxWidth: "100%", height: "auto" }} />
      <p className="price">{formatEGP(product.price)}</p>
      <p>{product.description}</p>
      {/* Programmatic navigation after an action */}
      <button type="button" className="primary" disabled={product.stock === 0} onClick={() => navigate("/cart", { state: { added: product.name } })}>
        Add to cart
      </button>
    </article>
  );
}
