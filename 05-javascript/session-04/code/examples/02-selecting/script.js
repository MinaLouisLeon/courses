// Selecting elements.  Open index.html with a local server or straight from the folder.
const log = document.getElementById("log");
const print = (...parts) => (log.textContent += parts.join(" ") + "\n");

// getElementById: one element by id, or null (fast, no # needed)
const list = document.getElementById("products");
print("getElementById:", list.id);
print("missing id:", document.getElementById("nope"));        // null

// querySelector: the FIRST match for any CSS selector, or null
print("querySelector('.price'):", document.querySelector(".price").textContent);
print("querySelector('[data-id=hub]'):", document.querySelector('[data-id="hub"]').textContent.trim());
print("querySelector('#q'):", document.querySelector("#q").type);

// querySelectorAll: ALL matches, as a static NodeList
const items = document.querySelectorAll("#products .product");
print("querySelectorAll count:", items.length);
items.forEach((item) => print("  -", item.dataset.id));        // NodeList has forEach
const prices = [...document.querySelectorAll(".price")].map((p) => Number(p.textContent));   // spread → real array
print("prices:", prices.join(", "), "| total:", prices.reduce((a, b) => a + b, 0));

// Search inside an element, not the whole document
print("inside the list:", list.querySelectorAll(".sold-out").length, "sold out");

// Form controls by name
const form = document.getElementById("search-form");
print("form.elements.q:", form.elements.q.id);

// matches and closest
const price = document.querySelector(".sold-out .price");
print("matches('.price'):", price.matches(".price"));
print("closest('li'):", price.closest("li").dataset.id);

// Older methods return LIVE HTMLCollections that update when the DOM changes
const live = document.getElementsByClassName("product");
const fixed = document.querySelectorAll(".product");
list.append(Object.assign(document.createElement("li"), { className: "product", textContent: "New lamp" }));
print("after adding one: live =", live.length, "| static =", fixed.length);
