// Task 02: product queries on ShopLite's products.json. Every function takes the products array
// and returns a new value (never sort or change the input).   Run:  node --test

// inStock(products): products with stock above 0
export function inStock(products) {}

// byCategory(products, category): products in that category; "All" returns every product
export function byCategory(products, category) {}

// search(products, query): case-insensitive match in name OR short. Trim the query; "" returns everything
export function search(products, query) {}

// sortProducts(products, order): "price-asc", "price-desc", "name" (A–Z, localeCompare); anything else
// returns the products array unchanged (the same array). Tip: toSorted
export function sortProducts(products, order) {}

// onSale(products): [{ id, percentOff }] for products where was is not null; percentOff rounded
export function onSale(products) {}

// categories(products): unique category names in the order they first appear. Tip: new Set
export function categories(products) {}

// priceLookup(products): { mouse: 350, keyboard: 1450, ... }. Tip: Object.fromEntries
export function priceLookup(products) {}
