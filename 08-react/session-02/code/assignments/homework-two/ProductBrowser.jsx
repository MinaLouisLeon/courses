// Homework two: a product browser with filters and a quick-view dialog.   npm run task assignments/homework-two
import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { formatEGP } from "../../src/data/products.js";

/**
 * Controlled filters. Props: filters ({ query, category, inStockOnly }), categories, onChange(nextFilters).
 * <form role="search" aria-label="Filter products">
 *   <label>Search <input type="search" name="query"></label>
 *   <label>Category <select name="category"> "All categories" (value "") then the categories </select></label>
 *   <label><input type="checkbox" name="inStockOnly"> In stock only</label>
 * </form>
 * Every change calls onChange with a NEW object (the old one with one field changed). Submitting doesn't reload.
 */
export function Filters({ filters, categories, onChange }) {
  // TODO
  void filters; void categories; void onChange;
  return null;
}

/**
 * The quick-view dialog, rendered with createPortal into document.body when `product` isn't null:
 * <div role="dialog" aria-modal="true" aria-label={name}> <h2>{name}</h2> <p>{formatted price}</p> <p>{description}</p>
 *   <button type="button">Close</button> </div>          Close calls onClose.
 */
export function QuickView({ product, onClose }) {
  // TODO
  void product; void onClose; void createPortal; void formatEGP;
  return null;
}

/**
 * Owns the filters (start: query "", category "", inStockOnly false) and the product being viewed.
 * Renders <Filters>, then the matching products (name contains the query, any case; the category; stock > 0 when
 * inStockOnly) as <ul aria-label="Products"> with <li>{name} <button>Quick view {name}</button></li>, or
 * <p>No products match your filters.</p>. Then a <QuickView> for the chosen product.
 * When the quick view closes, move the focus back to the button that opened it (use refs).
 */
export function ProductBrowser({ products }) {
  // TODO
  void products; void useRef; void useState;
  return null;
}
