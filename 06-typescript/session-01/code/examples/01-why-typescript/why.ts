// The same code in TypeScript. tsc reports every mistake BEFORE the code runs.
// Each "@ts-expect-error" line marks an error tsc found; delete one and run  npx tsc -p examples  to see the message.
// Run:  node why.ts

type CartLine = { name: string; price: number; qty: number };

const cart: CartLine[] = [
  { name: "Glide M2 mouse", price: 350, qty: 2 },
  // @ts-expect-error Type 'string' is not assignable to type 'number'.
  { name: "Arc LED desk lamp", price: "650", qty: 1 },
];

function subtotal(lines: CartLine[]): number {
  let sum = 0;
  for (const line of lines) sum += line.price * line.qty;
  return sum;
}

function label(line: CartLine): string {
  // @ts-expect-error Property 'toUppercase' does not exist on type 'string'. Did you mean 'toUpperCase'?
  return line.name.toUppercase();
}

const delivery: number = 60;
console.log("Total with delivery:", subtotal(cart) + delivery);
try {
  console.log(label(cart[0]!));
} catch (error) {
  console.log("tsc warned us about this one:", (error as Error).message);
}
