// Task 03: save and load the cart as JSON (localStorage stores only text).   Run:  node --test

// saveCart(cart): the cart as JSON text
export function saveCart(cart) {}

// loadCart(text): the cart back from text. Data from storage can be missing, broken or edited by hand, so:
//   - null, undefined, "" or invalid JSON → []         (try/catch around JSON.parse)
//   - not an array → []
//   - keep only lines that are objects with a non-empty string id and a whole-number qty above 0
//   - return only { id, qty } for each line (drop any other properties)
export function loadCart(text) {}
