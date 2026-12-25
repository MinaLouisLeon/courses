// The Session 1 receipt from the JavaScript course, with types.   Run:  node receipt.ts

type Line = { name: string; price: number; qty: number };
type Governorate = "Cairo" | "Alexandria" | "Giza" | "Gharbia" | "Aswan";

const NEAR: readonly Governorate[] = ["Cairo", "Alexandria", "Giza"];
const egp = new Intl.NumberFormat("en-US");
const formatEGP = (amount: number): string => `${egp.format(amount)} EGP`;

function deliveryFee(governorate: Governorate, subtotal: number): number {
  if (subtotal >= 1000) return 0;
  return NEAR.includes(governorate) ? 60 : 85;
}

function receipt(customer: string, governorate: Governorate, lines: Line[]): string {
  const subtotal = lines.reduce((sum, line) => sum + line.price * line.qty, 0);
  const fee = deliveryFee(governorate, subtotal);
  const rows = lines.map((l) => `${l.qty} × ${l.name}`.padEnd(32) + formatEGP(l.price * l.qty));
  return [
    `Receipt for ${customer} (${governorate})`,
    ...rows,
    "Subtotal".padEnd(32) + formatEGP(subtotal),
    "Delivery".padEnd(32) + (fee === 0 ? "Free" : formatEGP(fee)),
    "Total".padEnd(32) + formatEGP(subtotal + fee),
  ].join("\n");
}

console.log(receipt("Layla Hassan", "Alexandria", [
  { name: "Glide M2 wireless mouse", price: 350, qty: 2 },
  { name: "Arc LED desk lamp", price: 650, qty: 1 },
]));
// receipt("Omar", "Tanta", []);   // Error: '"Tanta"' is not assignable to type 'Governorate' (it's a city)
