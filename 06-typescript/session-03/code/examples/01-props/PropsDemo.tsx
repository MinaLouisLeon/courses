// Typing props
import type { ComponentProps, ReactNode } from "react";
import { SAMPLE, formatEGP } from "../types.ts";
import type { Product } from "../types.ts";

// 1. A props type, destructured in the parameter list
type BadgeProps = {
  variant: "sale" | "new" | "soldOut";     // a union: only these three values
  children: ReactNode;                      // anything React can render: text, elements, arrays, null
};

export function Badge({ variant, children }: BadgeProps) {
  return <span className={`badge badge--${variant}`}>{children}</span>;
}

// 2. Optional props with defaults (default parameter values, not defaultProps)
type ProductCardProps = {
  product: Product;
  onAdd: (id: string) => void;              // a callback prop: a function type
  compact?: boolean;
};

export function ProductCard({ product, onAdd, compact = false }: ProductCardProps) {
  const soldOut = product.stock === 0;
  return (
    <article className="card">
      <h3>
        {product.name} {product.was !== null && <Badge variant="sale">Sale</Badge>}
        {soldOut && <Badge variant="soldOut">Sold out</Badge>}
      </h3>
      {!compact && <p>{product.short}</p>}
      <p>{formatEGP(product.price)}</p>
      <IconButton label={`Add ${product.name} to cart`} disabled={soldOut} onClick={() => onAdd(product.id)}>
        +
      </IconButton>
    </article>
  );
}

// 3. Extending a real element's props: every <button> prop is allowed, plus our own
type IconButtonProps = ComponentProps<"button"> & { label: string };

export function IconButton({ label, children, ...rest }: IconButtonProps) {
  return (
    <button type="button" aria-label={label} title={label} {...rest}>
      {children}
    </button>
  );
}

// 4. Using them: TypeScript checks every prop at every use
export function PropsDemo() {
  const add = (id: string) => alert(`Added ${id}`);
  return (
    <div className="grid">
      {SAMPLE.map((p, i) => (
        <ProductCard key={p.id} product={p} onAdd={add} compact={i === 2} />
      ))}
      {/* <ProductCard product={SAMPLE[0]!} />          Error: Property 'onAdd' is missing */}
      {/* <Badge variant="hot">Hot</Badge>               Error: '"hot"' is not assignable */}
    </div>
  );
}
