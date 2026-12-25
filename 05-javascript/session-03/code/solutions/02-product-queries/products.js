// Solution: Task 02
export const inStock = (products) => products.filter((p) => p.stock > 0);

export const byCategory = (products, category) =>
  category === "All" ? products : products.filter((p) => p.category === category);

export function search(products, query) {
  const q = query.trim().toLowerCase();
  if (q === "") return products;
  return products.filter((p) => p.name.toLowerCase().includes(q) || p.short.toLowerCase().includes(q));
}

export function sortProducts(products, order) {
  switch (order) {
    case "price-asc":
      return products.toSorted((a, b) => a.price - b.price);
    case "price-desc":
      return products.toSorted((a, b) => b.price - a.price);
    case "name":
      return products.toSorted((a, b) => a.name.localeCompare(b.name));
    default:
      return products;
  }
}

export const onSale = (products) =>
  products
    .filter((p) => p.was !== null && p.was > p.price)
    .map((p) => ({ id: p.id, percentOff: Math.round(((p.was - p.price) / p.was) * 100) }));

export const categories = (products) => [...new Set(products.map((p) => p.category))];

export const priceLookup = (products) => Object.fromEntries(products.map((p) => [p.id, p.price]));
