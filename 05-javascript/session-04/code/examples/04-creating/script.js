// Creating, inserting, moving and removing elements
const log = document.getElementById("log");
const print = (...parts) => (log.textContent += parts.join(" ") + "\n");
const list = document.getElementById("list");
const products = [
  { name: "Glide M2 mouse", price: 350 },
  { name: "KX-80 keyboard", price: 1450 },
  { name: "<b>Bold</b> hub", price: 900 },        // a name with HTML in it: textContent shows it safely
];

// 1. createElement + textContent + append
const first = document.createElement("li");
first.textContent = `${products[0].name}: ${products[0].price} EGP`;
list.append(first);

// 2. Many at once: build them, then insert once (one page update instead of many)
const items = products.slice(1).map((p) => {
  const li = document.createElement("li");
  li.textContent = `${p.name}: ${p.price} EGP`;
  return li;
});
list.append(...items);
print("items:", list.children.length);

// 3. A <template>: write the markup in HTML, clone it in JS, fill it with textContent
const template = document.getElementById("item-template");
const clone = template.content.firstElementChild.cloneNode(true);
clone.querySelector(".name").textContent = "Arc LED desk lamp";
clone.querySelector(".price").textContent = "650 EGP";
list.prepend(clone);                                   // prepend: at the start

// 4. Other places to insert
const note = document.createElement("p");
note.textContent = "Prices include VAT.";
list.after(note);                                      // before, after: siblings
list.firstElementChild.before(Object.assign(document.createElement("li"), { textContent: "New arrivals:" }));

// 5. insertAdjacentHTML: fast for fixed markup, never for user data
note.insertAdjacentHTML("beforeend", " <small>(updated today)</small>");

// 6. Moving: appending an element that's already in the page MOVES it
list.append(list.firstElementChild);
print("moved 'New arrivals' to the end");

// 7. Removing and replacing
list.lastElementChild.remove();
print("after remove:", list.children.length);
setTimeout(() => {
  // replaceChildren: clear and fill in one step (empty arguments = clear)
  const fresh = products.map((p) => Object.assign(document.createElement("li"), { textContent: p.name }));
  list.replaceChildren(...fresh);
  print("after 2 seconds, replaceChildren rebuilt the list:", list.children.length, "items");
}, 2000);
