// Homework one: ShopLite's product page, built from components.   npm run task assignments/homework-one
import { useState } from "react";
import { formatEGP } from "../../src/data/products.js";

/**
 * <section aria-label="Specifications"> <h2>Specifications</h2>
 *   <dl> for each [name, value] in specs: <dt>{name}</dt><dd>{value}</dd> </dl>
 * </section>
 */
export function Specs({ specs }) {
  // TODO
  void specs;
  return null;
}

/**
 * <section aria-label="Buy">
 *   <p className="price">{price}</p> (with <del>{was}</del> when on sale)
 *   stock 0: <p>Sold out</p>, and no quantity or button
 *   otherwise: a quantity (− / + buttons labelled "Decrease quantity" / "Increase quantity", 1 to the stock, shown in
 *   an <output>) and <button type="button">Add to cart</button>, which calls onAdd(product.id, qty) and then shows
 *   <p role="status">Added {qty} to your cart.</p>
 * </section>
 */
export function BuyBox({ product, onAdd }) {
  // TODO
  void product; void onAdd; void useState; void formatEGP;
  return null;
}

/**
 * <article>
 *   <h1>{name}</h1>
 *   <img src="/images/products/{id}-800.jpg" alt={name} width={800} height={600} />
 *   <p>{description}</p>
 *   <BuyBox …/>  <Specs …/>
 * </article>
 */
export function ProductPage({ product, onAdd }) {
  // TODO
  void product; void onAdd;
  return null;
}
