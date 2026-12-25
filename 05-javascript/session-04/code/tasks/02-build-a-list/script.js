// Task 02: build a list from data. Use createElement or the <template>, and textContent (one product name
// contains HTML: it must appear as text, not run).
const PRODUCTS = [
  {
    "id": "mouse",
    "name": "Glide M2 wireless mouse",
    "price": 350,
    "stock": 42
  },
  {
    "id": "keyboard",
    "name": "KX-80 mechanical keyboard",
    "price": 1450,
    "stock": 15
  },
  {
    "id": "hub",
    "name": "7-in-1 USB-C hub",
    "price": 900,
    "stock": 30
  },
  {
    "id": "lamp",
    "name": "Arc LED desk lamp",
    "price": 650,
    "stock": 8
  },
  {
    "id": "headphones",
    "name": "Calm H5 noise-cancelling headphones",
    "price": 2300,
    "stock": 0
  },
  {
    "id": "backpack",
    "name": "Commuter laptop backpack",
    "price": 1100,
    "stock": 22
  },
  {
    "id": "test",
    "name": "<img src=x onerror=alert(1)> Test item",
    "price": 10,
    "stock": 3
  }
];

// render(products): fill #list with one <li> per product, using the <template id="row">:
//   .name   → the product name
//   .price  → e.g. "1,450 EGP"   (toLocaleString("en-US"))
//   .badge  → "Sold out" when stock is 0, otherwise remove the badge element
//   li.dataset.id → the product id
// Also set #summary to "Showing 7 products" (the number of products passed in).
// Replace the list each time (replaceChildren), so calling render twice doesn't duplicate rows.
function render(products) {
  // TODO
}

render(PRODUCTS);

// Buttons: #cheap shows only products under 1000 EGP; #all shows everything again
// TODO: two click listeners that call render with the right array
