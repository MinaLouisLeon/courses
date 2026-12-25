import { PRODUCTS } from "../../src/data/products.js";
import { ClassCounter, ClassProductCard, FunctionCounter, OldStyleCounter } from "./ClassComponents.jsx";

export function ClassDemo() {
  return (
    <div className="cols">
      <div>
        <h2>Props in a class</h2>
        <ClassProductCard product={PRODUCTS[0]} />
      </div>
      <div>
        <h2>State: three ways</h2>
        <p className="row"><ClassCounter /></p>
        <p className="row"><OldStyleCounter /></p>
        <p className="row"><FunctionCounter /></p>
      </div>
    </div>
  );
}
