// Basic types.   Run:  node types.ts      Check:  npx tsc -p examples   (from the code folder)

// Primitives: annotate with ": type"
const shopName: string = "ShopLite";
const price: number = 650;            // one number type: integers and decimals
const inStock: boolean = true;
const big: bigint = 9_007_199_254_740_993n;
const id: symbol = Symbol("order");

// Usually you don't need to write the type: TypeScript INFERS it from the value
let qty = 2;            // number
// qty = "two";         // Error: Type 'string' is not assignable to type 'number'.
const currency = "EGP"; // the literal type "EGP" (a const can never change)

// Arrays: two spellings, same meaning
const prices: number[] = [350, 1450, 900];
const names: Array<string> = ["Glide M2", "KX-80"];

// Tuples: a fixed length, a type per position
const pair: [string, number] = ["lamp", 650];
const [productId, productPrice] = pair;

// Object types
const product: { id: string; name: string; price: number; was?: number } = {
  id: "lamp",
  name: "Arc LED desk lamp",
  price: 650,              // was is optional (?), so it can be left out
};

// Type aliases give a type a name, so you can reuse it
type Product = {
  readonly id: string;     // readonly: can't be changed after creation
  name: string;
  price: number;
  was: number | null;      // a union: a number OR null
  tags?: string[];         // optional: string[] | undefined
};

const mouse: Product = { id: "mouse", name: "Glide M2 wireless mouse", price: 350, was: null };
// mouse.id = "m2";        // Error: Cannot assign to 'id' because it is a read-only property.
mouse.price = 320;         // fine

// Functions: type the parameters and (optionally) the return value
function lineTotal(unitPrice: number, quantity: number): number {
  return unitPrice * quantity;
}
const formatEGP = (amount: number): string => `${amount.toLocaleString("en-US")} EGP`;

// void: returns nothing useful
function log(message: string): void {
  console.log(`[${shopName}] ${message}`);
}

log(`${product.name}: ${formatEGP(lineTotal(price, qty))}`);
log(`Tuple: ${productId} costs ${productPrice}; in stock: ${inStock}; ${prices.length} prices; ${names.join(", ")}`);
log(`Mouse now ${formatEGP(mouse.price)}; currency code: ${currency}; ${big} ${id.description}`);

// null and undefined: with strict mode on (the default), they are NOT allowed unless the type says so
let coupon: string | undefined;
log(coupon === undefined ? "No coupon" : coupon.toUpperCase());
coupon = "welcome10";
log(coupon.toUpperCase());   // TypeScript knows it's a string here
