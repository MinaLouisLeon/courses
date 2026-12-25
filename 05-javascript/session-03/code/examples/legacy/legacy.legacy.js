// The old ways (for the "Deprecated → Modern" boxes).  Run:  node legacy.legacy.js

// 1. var self = this, and bind, to keep this inside callbacks
var order = {
  id: "SL-1",
  lines: function () {
    var self = this;
    return [1, 2].map(function (n) { return self.id + "-" + n; });
  },
  lines2: function () {
    return [1, 2].map(function (n) { return this.id + "-" + n; }.bind(this));
  },
};
console.log(order.lines(), order.lines2());

// 2. Deep copy with JSON
var original = { placed: new Date("2026-11-26"), items: [{ qty: 1 }], note: undefined };
var copy = JSON.parse(JSON.stringify(original));
console.log(typeof copy.placed, "note" in copy);   // string false: the date and undefined are lost

// 3. Copy-then-sort, and sorts that change the original
var prices = [900, 350, 1450];
var sorted = prices.slice().sort(function (a, b) { return a - b; });
console.log(sorted, prices);
var reversed = prices.reverse();                    // changes prices too!
console.log(reversed, prices);
