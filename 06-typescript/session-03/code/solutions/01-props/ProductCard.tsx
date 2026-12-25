// Solution: Task 01
import type { ComponentProps, ReactNode } from "react";
import type { Product } from "./types.ts";

const formatEGP = (amount: number) => `${amount.toLocaleString("en-US")} EGP`;

export type BadgeProps = {
  variant: "sale" | "new" | "soldOut";
  children: ReactNode;
};

export function Badge({ variant, children }: BadgeProps) {
  return <span className={`badge badge--${variant}`}>{children}</span>;
}

export type PriceTagProps = {
  amount: number;
  was?: number | null;
};

export function PriceTag({ amount, was = null }: PriceTagProps) {
  return (
    <p className="price">
      {formatEGP(amount)} {was !== null && <del>{formatEGP(was)}</del>}
    </p>
  );
}

export type IconButtonProps = ComponentProps<"button"> & { label: string };

export function IconButton({ label, children, ...rest }: IconButtonProps) {
  return (
    <button type="button" aria-label={label} title={label} {...rest}>
      {children}
    </button>
  );
}

export type ProductCardProps = {
  product: Product;
  onAdd: (id: string) => void;
  compact?: boolean;
};

export function ProductCard({ product, onAdd, compact = false }: ProductCardProps) {
  const soldOut = product.stock === 0;
  return (
    <article className="card">
      <h3>{product.name}</h3>
      {product.was !== null && <Badge variant="sale">Sale</Badge>}
      {soldOut && <Badge variant="soldOut">Sold out</Badge>}
      {!compact && <p>{product.short}</p>}
      <PriceTag amount={product.price} was={product.was} />
      <IconButton label={`Add ${product.name} to cart`} disabled={soldOut} onClick={() => onAdd(product.id)}>
        +
      </IconButton>
    </article>
  );
}
