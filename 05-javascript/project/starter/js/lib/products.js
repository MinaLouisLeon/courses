// Product queries. Start from your Session 3 task 02 solution.
// Difference: the category filter uses slugs ("keyboards-and-mice"), because that's what the <select> sends.
export const slugify = (text) => text.toLowerCase().replaceAll(" ", "-");

export function inStock(products) {}

export function byCategory(products, category) {
  // "" means every category
}

export function search(products, query) {}

export function sortProducts(products, order) {}

// New: { q, category, sort, stock } → the list to show
export function queryProducts(products, { q = "", category = "", sort = "featured", stock = false } = {}) {
  // TODO: combine the functions above
}

export function priceLookup(products) {}
