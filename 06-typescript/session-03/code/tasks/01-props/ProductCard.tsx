// Task 01: type the props. The components work; add the types the comments describe.
import type { ComponentProps, ReactNode } from "react";
import type { Product } from "./types.ts";

const formatEGP = (amount: number) => `${amount.toLocaleString("en-US")} EGP`;

// 1. BadgeProps: variant is "sale" | "new" | "soldOut"; children is anything React can render (ReactNode)
export type BadgeProps = unknown; // TODO

export function Badge({ variant, children }) {
  return <span className={`badge badge--${variant}`}>{children}</span>;
}

// 2. PriceTagProps: amount (number) and was (number | null, optional, default null)
export type PriceTagProps = unknown; // TODO

export function PriceTag({ amount, was }) {
  return (
    <p className="price">
      {formatEGP(amount)} {was !== null && <del>{formatEGP(was)}</del>}
    </p>
  );
}

// 3. IconButtonProps: every normal <button> prop (ComponentProps<"button">) plus label: string (required)
export type IconButtonProps = unknown; // TODO

export function IconButton({ label, children, ...rest }) {
  return (
    <button type="button" aria-label={label} title={label} {...rest}>
      {children}
    </button>
  );
}

// 4. ProductCardProps: product (Product), onAdd (a function that takes the id and returns nothing),
//    compact (optional boolean, default false)
export type ProductCardProps = unknown; // TODO

export function ProductCard({ product, onAdd, compact }) {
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
