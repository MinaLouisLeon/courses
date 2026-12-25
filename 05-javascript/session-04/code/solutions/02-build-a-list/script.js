// Solution: Task 02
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

const list = document.getElementById("list");
const template = document.getElementById("row");

function render(products) {
  const rows = products.map((product) => {
    const li = template.content.firstElementChild.cloneNode(true);
    li.dataset.id = product.id;
    li.querySelector(".name").textContent = product.name;
    li.querySelector(".price").textContent = `${product.price.toLocaleString("en-US")} EGP`;
    const badge = li.querySelector(".badge");
    if (product.stock === 0) badge.textContent = "Sold out";
    else badge.remove();
    return li;
  });
  list.replaceChildren(...rows);
  document.getElementById("summary").textContent = `Showing ${products.length} products`;
}

render(PRODUCTS);

document.getElementById("cheap").addEventListener("click", () => render(PRODUCTS.filter((p) => p.price < 1000)));
document.getElementById("all").addEventListener("click", () => render(PRODUCTS));
