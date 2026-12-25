// Task 01: functions and interfaces. Follow the numbered comments, then run  npm test.

// 1. An interface Product: readonly id (string), name (string), price (number), was (number or null), stock (number)
// TODO

// 2. An interface CartLine: readonly id (string), qty (number)
// TODO

export const PRODUCTS: readonly Product[] = [
  { id: "mouse", name: "Glide M2 wireless mouse", price: 350, was: null, stock: 42 },
  { id: "keyboard", name: "KX-80 mechanical keyboard", price: 1450, was: 1600, stock: 15 },
  { id: "lamp", name: "Arc LED desk lamp", price: 650, was: 750, stock: 8 },
  { id: "headphones", name: "Calm H5 noise-cancelling headphones", price: 2300, was: null, stock: 0 },
];

// 3. A function type PriceFormatter: (amount: number, currency?: "EGP" | "USD") => string
//    and formatPrice of that type. The currency defaults to "EGP".  formatPrice(1450) → "1,450 EGP"
// TODO: export type PriceFormatter = ...
export const formatPrice = (amount, currency) => `${amount.toLocaleString("en-US")} ${currency}`;

// 4. addItem never changes the cart it's given (readonly CartLine[]) and returns a new CartLine[].
//    qty is optional (default 1)
export function addItem(cart, id, qty) {
  const existing = cart.find((line) => line.id === id);
  if (existing) return cart.map((line) => (line.id === id ? { ...line, qty: line.qty + qty } : line));
  return [...cart, { id, qty }];
}

// 5. total: the cart total, minus any number of flat discounts (a rest parameter of numbers), never below 0
export function total(cart, products, ...discounts) {
  // TODO
}

// 6. Overloads: getProduct(products, id: string) returns Product | undefined;
//    getProduct(products, ids: string[]) returns Product[] (unknown ids are skipped)
// TODO: two overload signatures, then the implementation
export function getProduct(products, idOrIds) {
  // TODO
}

// 7. A type predicate: inStock(product) is true when stock > 0, and narrows to InStockProduct
export type InStockProduct = Product & { stock: number };
export function inStock(product) {
  return product.stock > 0;
}
