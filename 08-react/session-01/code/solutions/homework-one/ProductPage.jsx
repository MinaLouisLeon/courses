// Homework one solution.
import { useState } from "react";
import { formatEGP } from "../../src/data/products.js";

export function Specs({ specs }) {
  return (
    <section aria-label="Specifications">
      <h2>Specifications</h2>
      <dl>
        {specs.map(([name, value]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function BuyBox({ product, onAdd }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(null);
  const onSale = product.was !== null && product.was > product.price;

  function add() {
    onAdd(product.id, qty);
    setAdded(qty);
  }

  return (
    <section aria-label="Buy">
      <p className="price">
        {formatEGP(product.price)} {onSale && <del>{formatEGP(product.was)}</del>}
      </p>
      {product.stock === 0 ? (
        <p>Sold out</p>
      ) : (
        <>
          <span className="qty">
            <button type="button" aria-label="Decrease quantity" disabled={qty <= 1} onClick={() => setQty(qty - 1)}>−</button>
            <output>{qty}</output>
            <button type="button" aria-label="Increase quantity" disabled={qty >= product.stock} onClick={() => setQty(qty + 1)}>+</button>
          </span>{" "}
          <button type="button" className="primary" onClick={add}>Add to cart</button>
          {added !== null && <p role="status">Added {added} to your cart.</p>}
        </>
      )}
    </section>
  );
}

export function ProductPage({ product, onAdd }) {
  return (
    <article>
      <h1>{product.name}</h1>
      <img src={`/images/products/${product.id}-800.jpg`} alt={product.name} width={800} height={600} style={{ maxWidth: "100%", height: "auto" }} />
      <p>{product.description}</p>
      <BuyBox product={product} onAdd={onAdd} />
      <Specs specs={product.specs} />
    </article>
  );
}
