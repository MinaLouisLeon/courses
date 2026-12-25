// Homework four solution: favourites saved in localStorage
const PRODUCTS = [
  {
    "id": "mouse",
    "name": "Glide M2 wireless mouse",
    "price": 350
  },
  {
    "id": "keyboard",
    "name": "KX-80 mechanical keyboard",
    "price": 1450
  },
  {
    "id": "hub",
    "name": "7-in-1 USB-C hub",
    "price": 900
  },
  {
    "id": "lamp",
    "name": "Arc LED desk lamp",
    "price": 650
  },
  {
    "id": "headphones",
    "name": "Calm H5 noise-cancelling headphones",
    "price": 2300
  },
  {
    "id": "backpack",
    "name": "Commuter laptop backpack",
    "price": 1100
  }
];

const KEY = "shoplite-favourites";
const grid = document.getElementById("grid");
const onlyFavs = document.getElementById("only-favs");
const status = document.getElementById("fav-status");

function loadFavourites() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(data) ? data.filter((id) => PRODUCTS.some((p) => p.id === id)) : [];
  } catch {
    return [];
  }
}

let favourites = loadFavourites();

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(favourites));
  } catch {
    // storage blocked: favourites last until the page is closed
  }
}

function card(product) {
  const li = document.getElementById("product").content.firstElementChild.cloneNode(true);
  li.dataset.id = product.id;
  li.querySelector(".name").textContent = product.name;
  li.querySelector(".price").textContent = `${product.price.toLocaleString("en-US")} EGP`;
  const button = li.querySelector(".fav");
  const isFav = favourites.includes(product.id);
  button.setAttribute("aria-pressed", String(isFav));
  button.lastChild.textContent = isFav ? " ♥" : " ♡";
  return li;
}

function render() {
  const shown = onlyFavs.checked ? PRODUCTS.filter((p) => favourites.includes(p.id)) : PRODUCTS;
  grid.replaceChildren(...shown.map(card));
  if (shown.length === 0) {
    grid.append(Object.assign(document.createElement("li"), { className: "empty", textContent: "No favourites yet." }));
  }
  document.getElementById("fav-count").textContent = favourites.length;
}

grid.addEventListener("click", (event) => {
  const button = event.target.closest(".fav");
  if (!button) return;
  const id = button.closest("li").dataset.id;
  const name = PRODUCTS.find((p) => p.id === id).name;
  if (favourites.includes(id)) {
    favourites = favourites.filter((f) => f !== id);
    status.textContent = `Removed ${name} from favourites.`;
  } else {
    favourites = [...favourites, id];
    status.textContent = `Added ${name} to favourites.`;
  }
  save();
  render();
  grid.querySelector(`[data-id="${id}"] .fav`)?.focus();
});

onlyFavs.addEventListener("change", render);

window.addEventListener("storage", (event) => {
  if (event.key === KEY) {
    favourites = loadFavourites();
    render();
  }
});

render();
