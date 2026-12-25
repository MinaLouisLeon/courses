// JSX: HTML-like syntax that compiles to function calls. The rules in one component.
import { formatEGP, PRODUCTS } from "../../src/data/products.js";

const lamp = PRODUCTS.find((p) => p.id === "lamp");

export function JsxBasics() {
  const onSale = lamp.was !== null;
  const style = { color: "var(--teal)", fontWeight: 700 }; // 6. style takes an object, camelCase properties

  return (
    // 1. One root element (or a fragment <>…</>)
    <article className="card">
      {/* 2. className, not class; htmlFor, not for */}
      {/* 3. Every tag is closed: <img />, <br />, <input /> */}
      <img src={`/images/products/${lamp.id}-400.jpg`} alt="" width={400} height={300} />
      {/* 4. { } holds any JavaScript expression */}
      <h3>{lamp.name}</h3>
      <p className="price">
        {formatEGP(lamp.price)} {onSale && <del>{formatEGP(lamp.was)}</del>}
      </p>
      {/* 5. Attributes are camelCase: onClick, tabIndex, aria-* and data-* stay as they are */}
      <p style={style} data-stock={lamp.stock} aria-live="polite">{lamp.stock} in stock</p>
      <label htmlFor="qty">Quantity</label> <input id="qty" type="number" defaultValue={1} min={1} />
      {/* 7. Lists come from arrays: map() to elements (Session 2 covers keys) */}
      <ul>{["USB charging", "Warm to cool light"].map((f) => <li key={f}>{f}</li>)}</ul>
      {/* 8. Text is escaped: this shows the tags, it doesn't run them */}
      <p>{"<script>alert('hi')</script>"}</p>
    </article>
  );
}
