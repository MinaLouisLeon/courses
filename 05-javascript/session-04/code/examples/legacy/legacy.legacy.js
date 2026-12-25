// The old ways (for the "Deprecated → Modern" boxes). A classic script, so its functions are global.
var log = document.getElementById("log");

// Called from onclick="addToCart('lamp')": it must be a global function
function addToCart(id) {
  log.textContent += "inline onclick added " + id + "\n";
}
window.addToCart = addToCart;

// keypress is deprecated, and keyCode/which are numbers that depend on keyboard layout
document.getElementById("old-input").onkeypress = function (event) {
  var code = event.keyCode || event.which;
  log.textContent += "keypress keyCode " + code + (code === 13 ? " (Enter)" : "") + "\n";
};

// onclick property: only ONE handler; a second assignment replaces the first
var button = document.querySelector("button");
button.onclick = function () { log.textContent += "first handler\n"; };
button.onclick = function () { log.textContent += "second handler replaced the first (and the inline one)\n"; };
