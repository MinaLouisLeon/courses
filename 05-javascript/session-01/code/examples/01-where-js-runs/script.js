// script.js: loaded with <script src="script.js" defer> in the <head>.
// "defer" downloads the file in parallel and runs it after the HTML is parsed,
// so the elements below already exist when this code runs.

console.log("Hello, console!");          // a message for developers
console.info("ShopLite has", 6, "products");
console.warn("This is a warning");       // yellow in the console
console.error("This is an error");       // red in the console

// Change the page (you'll learn this properly in Session 4)
document.querySelector("#out").textContent = "JavaScript changed this text.";

document.querySelector("#hello").addEventListener("click", () => {
  console.log("The button was clicked at", new Date().toLocaleTimeString());
});
