// Changing arrays.  Run:  node manipulation.js

const cart = ["mouse", "lamp"];

// push / pop: the END
cart.push("hub");                     // returns the new length
console.log(cart);                    // [ 'mouse', 'lamp', 'hub' ]
const last = cart.pop();              // removes and returns the last item
console.log(last, cart);              // hub [ 'mouse', 'lamp' ]

// unshift / shift: the START (slower on big arrays: every index moves)
cart.unshift("keyboard");
console.log(cart);                    // [ 'keyboard', 'mouse', 'lamp' ]
const firstItem = cart.shift();
console.log(firstItem, cart);         // keyboard [ 'mouse', 'lamp' ]

// splice(start, deleteCount, ...itemsToInsert): remove and/or insert IN PLACE
const items = ["mouse", "keyboard", "hub", "lamp"];
const removed = items.splice(1, 2);           // remove 2 items from index 1
console.log(removed, items);                  // [ 'keyboard', 'hub' ] [ 'mouse', 'lamp' ]
items.splice(1, 0, "backpack");               // insert without removing
console.log(items);                           // [ 'mouse', 'backpack', 'lamp' ]
items.splice(-1, 1, "headphones");            // replace the last item
console.log(items);                           // [ 'mouse', 'backpack', 'headphones' ]

// slice(start, end): COPY a part. The original is unchanged. end is not included
const all = ["mouse", "keyboard", "hub", "lamp", "backpack"];
console.log(all.slice(1, 3));                 // [ 'keyboard', 'hub' ]
console.log(all.slice(-2));                   // the last two
console.log(all.slice());                     // a full (shallow) copy
console.log(all);                             // unchanged

// splice changes the array; slice copies. A memory aid: sPLICE = surgery, sLICE = a slice of bread

// Copy-instead-of-change versions (ES2023) — React state needs these
const prices = [900, 350, 1450];
console.log(prices.toSorted((a, b) => a - b), prices);   // sorted copy; original unchanged
console.log(prices.toReversed());
console.log(prices.with(0, 950));                        // a copy with index 0 replaced
console.log(prices.toSpliced(1, 1));                     // a copy with one item removed

// Spread: copy and combine
const more = [...prices, 650];
const combined = [...cart, ...items];
console.log(more, combined);

// concat also returns a new array
console.log([1, 2].concat([3, 4]));
