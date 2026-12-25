// Changing content, attributes, classes and styles
const log = document.getElementById("log");
const print = (...parts) => (log.textContent += parts.join(" ") + "\n");

// textContent: plain text. Safe: any < > are shown as characters, never run as HTML
const name = document.getElementById("name");
print("textContent:", name.textContent);
name.textContent = "Arc LED desk lamp (new)";

// innerHTML: parses a string as HTML. Use it only with markup YOU wrote
document.getElementById("price").innerHTML = "<ins>600 EGP</ins> <del>650 EGP</del>";

// NEVER put user input or server data into innerHTML: it can run code (XSS)
const userReview = '<img src="x" onerror="alert(\'hacked\')"> Great lamp!';
document.getElementById("review").textContent = userReview;   // shown as text: safe
// document.getElementById("review").innerHTML = userReview;   // would run the onerror code
print("review set with textContent, so the <img> is just text");

// innerText respects CSS (hidden text is skipped) and is slower; prefer textContent

// Attributes
const photo = document.getElementById("photo");
photo.alt = "Arc LED desk lamp, black";              // properties for standard attributes
photo.setAttribute("title", "Click to zoom");        // setAttribute / getAttribute for any attribute
print("alt:", photo.alt, "| title:", photo.getAttribute("title"));

// data-* attributes ↔ dataset (data-product-id → dataset.productId)
const card = document.getElementById("product");
card.dataset.productId = "lamp";
print("data attribute:", card.outerHTML.match(/data-product-id="[^"]+"/)[0]);

// Classes: classList is better than editing className
card.classList.add("highlight");
card.classList.toggle("sale");                        // adds if missing, removes if present
print("classes:", [...card.classList].join(" "), "| has sale?", card.classList.contains("sale"));

// Inline styles: for values calculated in JS. For everything else, toggle a class
photo.style.borderRadius = "12px";                    // camelCase for CSS properties
card.style.setProperty("--accent", "#ff6b3d");        // custom properties need setProperty

// Boolean properties and hidden
const buy = document.getElementById("buy");
buy.disabled = true;
buy.textContent = "Out of stock";
print("button disabled:", buy.disabled);

// ARIA attributes for screen readers
buy.setAttribute("aria-describedby", "price");
