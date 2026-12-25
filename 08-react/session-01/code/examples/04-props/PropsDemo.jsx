// Props: data passed from parent to child. Read-only in the child.
import { formatEGP, PRODUCTS } from "../../src/data/products.js";

// Destructuring with defaults (React 19 ignores defaultProps on function components)
function Badge({ label, tone = "info" }) {
  return <span className={tone === "info" ? "badge" : `badge badge--${tone}`}>{label}</span>;
}

// Any value can be a prop: strings, numbers, booleans, objects, arrays, functions, JSX
function ProductRow({ product, highlight = false, onSelect, extra }) {
  return (
    <li style={{ fontWeight: highlight ? 700 : 400 }}>
      {product.name} · {formatEGP(product.price)} {extra}{" "}
      <button type="button" onClick={() => onSelect(product)}>Select</button>
    </li>
  );
}

// Spreading an object into props, and passing children through
function Card({ children, ...rest }) {
  return <div className="card" {...rest}>{children}</div>;
}

export function PropsDemo() {
  const select = (product) => alert(`You chose ${product.name}`);
  return (
    <div className="cols">
      <Card aria-label="Badges">
        <p><Badge label="New" /> <Badge label="Sale" tone="sale" /> <Badge label="Sold out" tone="out" /></p>
      </Card>
      <Card aria-label="Products">
        <ul>
          {PRODUCTS.slice(0, 3).map((p, i) => (
            <ProductRow key={p.id} product={p} highlight={i === 0} onSelect={select} extra={p.was && <Badge label="Sale" tone="sale" />} />
          ))}
        </ul>
        <p className="hint">Props flow down; events flow up through function props like onSelect.</p>
      </Card>
    </div>
  );
}
