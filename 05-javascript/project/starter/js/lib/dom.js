// Small DOM helpers shared by the page scripts.

/** Creates an element: el("p", { className: "price" }, "350 EGP", childNode, ...) */
export function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key.startsWith("data-") || key.startsWith("aria-") || key === "role") {
      node.setAttribute(key, value);
    } else {
      node[key] = value;
    }
  }
  node.append(...children.filter((child) => child !== null && child !== undefined && child !== false));
  return node;
}

/** Fills a <select> with options, keeping the first placeholder option. */
export function fillSelect(select, values, selected = "") {
  const placeholder = select.querySelector('option[value=""]');
  select.replaceChildren(...(placeholder ? [placeholder] : []), ...values.map((v) => new Option(v, v, false, v === selected)));
}

/** Loads the catalogue. Throws if the network and the cache both fail. */
export async function loadProducts() {
  const response = await fetch("data/products.json");
  if (!response.ok) throw new Error(`Products: HTTP ${response.status}`);
  return response.json();
}
