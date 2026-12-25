// The old ways (for the "Deprecated → Modern" boxes).  Run:  node arguments-and-iife.legacy.js

// 1. The arguments object instead of rest parameters
function sumOld() {
  var total = 0;
  for (var i = 0; i < arguments.length; i++) total += arguments[i];
  return total;
}
console.log(sumOld(350, 650, 900));

// 2. Defaults by hand
function orderLineOld(name, qty) {
  qty = qty || 1;            // bug: 0 becomes 1
  return qty + " x " + name;
}
console.log(orderLineOld("Glide M2", 0));

// 3. An IIFE (Immediately Invoked Function Expression) to avoid creating global variables
var Shop = (function () {
  var count = 0;               // private
  return {
    add: function () { count++; return count; },
  };
})();
console.log(Shop.add(), Shop.add());
