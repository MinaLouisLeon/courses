import { PRODUCTS } from "./products.js";

export const formatEGP = (amount) => `${amount.toLocaleString("en-US")} EGP`;

// Joins each cart line with its product
export function cartRows(lines) {
  return lines.map((line) => {
    const product = PRODUCTS.find((p) => p.id === line.id);
    return { id: line.id, name: product.name, price: product.price, qty: line.qty };
  });
}

export function subtotal(rows) {
  return rows.reduce((sum, row) => sum + row.prize * row.qty, 0);
}

export function setQty(lines, id, qty) {
  return lines.map((l) => (l.id === id ? { ...l, qty } : l));
}
