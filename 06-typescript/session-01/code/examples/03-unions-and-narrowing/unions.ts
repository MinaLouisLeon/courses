// Unions, literal types and narrowing.   Run:  node unions.ts

// Literal types: only these exact values
type OrderStatus = "pending" | "packed" | "shipped" | "delivered";
let status: OrderStatus = "pending";
status = "shipped";
// status = "lost";        // Error: Type '"lost"' is not assignable to type 'OrderStatus'.

// A union of different types
type Price = number | string;    // e.g. 650 or "650 EGP" typed by an admin

// Narrowing: inside each branch, TypeScript knows the exact type
function toNumber(price: Price): number {
  if (typeof price === "number") {
    return price;                 // price: number
  }
  return Number.parseFloat(price);   // price: string
}

// Discriminated unions: a shared "kind" property tells the members apart
type Payment =
  | { kind: "cash" }
  | { kind: "card"; last4: string }
  | { kind: "wallet"; phone: string };

function describe(payment: Payment): string {
  switch (payment.kind) {
    case "cash":
      return "Cash on delivery";
    case "card":
      return `Card ending ${payment.last4}`;        // last4 exists only on the card member
    case "wallet":
      return `Mobile wallet ${payment.phone}`;
    default: {
      const unreachable: never = payment;          // a compile error if a new kind is added and not handled
      return unreachable;
    }
  }
}

// Other ways to narrow
function lengthOf(value: string | string[] | null): number {
  if (value === null) return 0;                    // equality
  if (Array.isArray(value)) return value.length;   // Array.isArray
  return value.length;                             // string
}

type Admin = { name: string; permissions: string[] };
type Customer = { name: string; orders: number };
function greet(user: Admin | Customer): string {
  return "permissions" in user ? `Admin ${user.name}` : `${user.name}, ${user.orders} orders`;   // "in"
}

// as const: the narrowest literal types, read-only
const GOVERNORATES = ["Cairo", "Alexandria", "Giza"] as const;
type NearGovernorate = (typeof GOVERNORATES)[number];   // "Cairo" | "Alexandria" | "Giza"
const near: NearGovernorate = "Giza";

console.log(toNumber(650), toNumber("1450.50"));
console.log(describe({ kind: "card", last4: "4417" }), "|", describe({ kind: "cash" }));
console.log(lengthOf(null), lengthOf("lamp"), lengthOf(["a", "b"]));
console.log(greet({ name: "Mina", permissions: ["all"] }), "|", greet({ name: "Layla", orders: 3 }));
console.log(status, near, GOVERNORATES.length);
