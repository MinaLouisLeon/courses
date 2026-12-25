// Functions in depth.   Run:  node examples/01-functions/functions.ts

// Optional (?) and default parameters
function orderLine(name: string, price: number, qty = 1, note?: string): string {
  const base = `${qty} × ${name} = ${price * qty} EGP`;
  return note === undefined ? base : `${base} (${note})`;   // note: string | undefined
}
console.log(orderLine("Glide M2", 350));
console.log(orderLine("Glide M2", 350, 2, "gift wrap"));
// orderLine("Glide M2");           // Error: Expected 2-4 arguments, but got 1.

// Rest parameters are arrays
function sum(...amounts: number[]): number {
  return amounts.reduce((total, a) => total + a, 0);
}
console.log(sum(350, 650, 900));

// Function types: describe a function's shape
type Discount = (subtotal: number) => number;
const tenPercent: Discount = (subtotal) => Math.round(subtotal * 0.1);   // parameter types come from Discount
const flat200: Discount = (subtotal) => (subtotal >= 1000 ? 200 : 0);

// Callbacks: a parameter that is a function
function applyDiscounts(subtotal: number, discounts: Discount[]): number {
  return discounts.reduce((total, discount) => total - discount(total), subtotal);
}
console.log(applyDiscounts(1500, [tenPercent, flat200]));

// void callbacks: the caller ignores the result
function forEachPrice(prices: number[], callback: (price: number, index: number) => void): void {
  prices.forEach(callback);
}
forEachPrice([350, 650], (price, i) => console.log(`#${i + 1}: ${price}`));

// Overloads: one function, several call signatures
function format(amount: number): string;
function format(amounts: number[]): string[];
function format(input: number | number[]): string | string[] {
  const one = (n: number) => `${n.toLocaleString("en-US")} EGP`;
  return Array.isArray(input) ? input.map(one) : one(input);
}
const single = format(1450);          // string
const many = format([350, 650]);      // string[]
console.log(single, many);
// A union parameter is often simpler than overloads: reach for overloads only when the RETURN type depends on the input

// Type predicates: a function that narrows
type Product = { id: string; price: number; was: number | null };
type SaleProduct = Product & { was: number };
function isOnSale(product: Product): product is SaleProduct {
  return product.was !== null && product.was > product.price;
}
const products: Product[] = [{ id: "lamp", price: 650, was: 750 }, { id: "mouse", price: 350, was: null }];
const onSale = products.filter(isOnSale);     // SaleProduct[]: was is a number here
console.log(onSale.map((p) => `${p.id}: ${p.was - p.price} off`));
