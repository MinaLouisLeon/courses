import type { ComponentProps } from "react";
import type { Expect, Equal } from "../../expect.ts";
import { Badge, IconButton, PriceTag, ProductCard } from "./ProductCard.tsx";
import type { BadgeProps, ProductCardProps } from "./ProductCard.tsx";
import { LAMP } from "./types.ts";
import type { Product } from "./types.ts";

export type Checks = [
  Expect<Equal<BadgeProps["variant"], "sale" | "new" | "soldOut">>,
  Expect<Equal<ProductCardProps["product"], Product>>,
  Expect<Equal<ProductCardProps["onAdd"], (id: string) => void>>,
  Expect<Equal<ProductCardProps["compact"], boolean | undefined>>,
  Expect<Equal<ComponentProps<typeof PriceTag>["was"], number | null | undefined>>,
];

export const fine = [
  <ProductCard key="a" product={LAMP} onAdd={() => {}} />,
  <PriceTag key="b" amount={650} />,
  <IconButton key="c" label="Add" type="submit" disabled />,
];

export const wrong = [
  // @ts-expect-error onAdd is required
  <ProductCard key="1" product={LAMP} />,
  // @ts-expect-error "hot" is not a badge variant
  <Badge key="2" variant="hot">Hot</Badge>,
  // @ts-expect-error label is required
  <IconButton key="3">+</IconButton>,
  // @ts-expect-error amount must be a number
  <PriceTag key="4" amount="650" />,
];
