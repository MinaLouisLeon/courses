// Shows YOUR task components while you work. Change ../tasks/ to ../solutions/ to compare.
import { PRODUCTS } from "../src/data/products.js";
import { ProductCard } from "../tasks/01-jsx-components/components.jsx";
import { MiniShop, QuantityPicker } from "../tasks/02-props-state/state.jsx";
import { Countdown, ErrorBoundary } from "../tasks/03-class-lifecycle/classes.jsx";
import { KEYBOARD } from "../assignments/homework-one/data.js";
import { ProductPage } from "../assignments/homework-one/ProductPage.jsx";

export function TasksPreview() {
  return (
    <div className="cols">
      <div><h3>Task 01</h3><div className="grid">{PRODUCTS.slice(0, 2).map((p) => <ProductCard key={p.id} product={p} />)}</div></div>
      <div><h3>Task 02</h3><QuantityPicker max={5} /><MiniShop products={PRODUCTS.slice(0, 3)} /></div>
      <div><h3>Task 03</h3><ErrorBoundary><Countdown seconds={90} /></ErrorBoundary></div>
      <div><h3>Homework one</h3><ProductPage product={KEYBOARD} onAdd={(id, qty) => console.log("add", id, qty)} /></div>
    </div>
  );
}
