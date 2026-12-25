// Type inference: let TypeScript work out the types, annotate the edges.   Run:  node inference.ts

const total = 350 * 2;                  // number
const names = ["Glide", "KX-80"];       // string[]
const mixed = [350, "lamp"];            // (string | number)[]
const product = { id: "lamp", price: 650 };   // { id: string; price: number }

// Return types are inferred too
function deliveryFee(subtotal: number) {   // returns number
  return subtotal >= 1000 ? 0 : 60;
}

// Contextual typing: the callback's parameter types come from where it's used
const doubled = names.map((name) => name.length * 2);   // name: string, doubled: number[]
// Browser event callbacks work the same way: in addEventListener("click", (event) => ...), event is a MouseEvent

// When to write types yourself:
//  - function parameters (TypeScript can't guess them)
//  - exported functions' return types (a clear contract, better error messages)
//  - empty arrays and values that start as null:
const cart: string[] = [];             // without ": string[]", cart would be any[] (an error in strict mode)
let selected: string | null = null;    // otherwise selected could only ever be null
selected = "lamp";

console.log(total, mixed, product.price, deliveryFee(850), doubled, cart.length, selected);
