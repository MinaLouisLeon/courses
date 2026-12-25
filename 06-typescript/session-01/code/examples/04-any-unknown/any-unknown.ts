// any, unknown, assertions and satisfies.   Run:  node any-unknown.ts

// any switches type checking OFF. Everything is allowed, so mistakes slip through
const fromApiAny: any = JSON.parse('{"price": "650"}');
try {
  console.log(fromApiAny.price.toFixed(2));   // no error from tsc, but price is a string: crashes
} catch (error) {
  console.log("any let this through:", (error as Error).message);
}

// unknown: "could be anything", so you must CHECK before using it
const fromApi: unknown = JSON.parse('{"price": 650}');
// fromApi.price;           // Error: 'fromApi' is of type 'unknown'.
if (typeof fromApi === "object" && fromApi !== null && "price" in fromApi && typeof fromApi.price === "number") {
  console.log("Checked price:", fromApi.price.toFixed(2));
}

// Type assertions (as): YOU tell the compiler the type. It trusts you, so use them rarely
const raw = '{"id":"lamp","price":650}';
const asserted = JSON.parse(raw) as { id: string; price: number };
console.log(asserted.id);

// The non-null assertion (!): "this is definitely not null/undefined"
const prices = new Map([["lamp", 650]]);
const lampPrice = prices.get("lamp")!;      // get() returns number | undefined
console.log(lampPrice + 1);
// Safer: check, or give a default
console.log((prices.get("mouse") ?? 0) + 1);

// satisfies: check a value against a type WITHOUT losing its exact inferred type
type Fees = Record<string, number>;
const fees = { Cairo: 60, Alexandria: 60, Giza: 60, other: 85 } satisfies Fees;
console.log(fees.Cairo);                 // fees.Cairo is known to exist
// const fees2: Fees = {...}; fees2.Cairo would be "number" too, but fees2.Kairo wouldn't be an error

// never: a value that can't happen (a function that always throws)
function fail(message: string): never {
  throw new Error(message);
}
try {
  fail("Out of stock");
} catch (error) {
  console.log("never-returning function threw:", (error as Error).message);
}
