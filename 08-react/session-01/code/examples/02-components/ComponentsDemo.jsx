import { PRODUCTS } from "../../src/data/products.js";
import { Panel } from "./Panel.jsx";
import { ProductCard } from "./ProductCard.jsx";

export function ComponentsDemo() {
  return (
    <>
      <Panel title="Delivery">
        <p>60 EGP in Cairo, Alexandria and Giza. Free from 1,000 EGP.</p>
      </Panel>
      <Panel title="Heads up" tone="warning">
        <p>The headphones are sold out until next week.</p>
      </Panel>
      <div className="grid">
        {PRODUCTS.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </>
  );
}
