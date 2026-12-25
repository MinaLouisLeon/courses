// Generics.   Run:  node examples/05-generics/generics.ts

// A generic function: T is a type parameter, filled in at each call
function first<T>(items: readonly T[]): T | undefined {
  return items[0];
}
const firstPrice = first([350, 650]);          // T = number → number | undefined
const firstName = first(["lamp", "mouse"]);    // T = string → string | undefined

// Constraints: T must have certain properties
function byId<T extends { id: string }>(items: readonly T[], id: string): T | undefined {
  return items.find((item) => item.id === id);
}

// keyof and indexed access: K is one of T's keys, T[K] is that property's type
function pluck<T, K extends keyof T>(items: readonly T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}

type Product = { id: string; name: string; price: number; stock: number };
const products: Product[] = [
  { id: "mouse", name: "Glide M2 wireless mouse", price: 350, stock: 42 },
  { id: "lamp", name: "Arc LED desk lamp", price: 650, stock: 8 },
];
const prices = pluck(products, "price");      // number[]
const names = pluck(products, "name");        // string[]
// pluck(products, "colour");                 // Error: '"colour"' is not assignable to '"id" | "name" | "price" | "stock"'

// Generic types
type ApiResponse<T> = { data: T; fetchedAt: string };
type Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };   // E has a default

function parseQty(text: string): Result<number> {
  const qty = Number(text);
  return Number.isInteger(qty) && qty > 0 ? { ok: true, value: qty } : { ok: false, error: `Not a quantity: ${text}` };
}

// A generic class
class Store<T> {
  #state: T;
  #listeners: ((state: T) => void)[] = [];
  constructor(initial: T) {
    this.#state = initial;
  }
  get(): T {
    return this.#state;
  }
  set(next: T): void {
    this.#state = next;
    for (const listener of this.#listeners) listener(next);
  }
  subscribe(listener: (state: T) => void): () => void {
    this.#listeners.push(listener);
    return () => {
      this.#listeners = this.#listeners.filter((l) => l !== listener);
    };
  }
}
const cartCount = new Store(0);                   // Store<number>, inferred
const unsubscribe = cartCount.subscribe((n) => console.log("count is now", n));
cartCount.set(3);
unsubscribe();
cartCount.set(4);                                 // nothing logged
// cartCount.set("4");                            // Error: 'string' is not assignable to 'number'

// Built-in utility types: new types made from existing ones
type ProductPatch = Partial<Product>;                       // every property optional
type ProductCard = Pick<Product, "id" | "name" | "price">;  // only these
type NewProduct = Omit<Product, "id">;                      // everything except id
type PriceList = Record<Product["id"], number>;             // { [id: string]: number }
type Frozen = Readonly<Product>;                            // every property readonly
const patch: ProductPatch = { price: 320 };
const card: ProductCard = { id: "mouse", name: "Glide M2", price: 350 };
const draft: NewProduct = { name: "Hub", price: 900, stock: 15 };
const list: PriceList = { mouse: 350 };
const frozen: Frozen = products[0]!;
type Parsed = ReturnType<typeof parseQty>;                  // Result<number>

const parsed: Parsed = parseQty("2");
console.log(firstPrice, firstName, byId(products, "lamp")?.name, prices, names);
console.log(parseQty("two"), parsed, patch, card.name, draft.name, list.mouse, frozen.id, cartCount.get());

// Generics you already use: Array<T>, Promise<T>, Map<K, V>, Set<T>, and React's useState<T>
const stock = new Map<string, number>([["lamp", 8]]);
console.log(stock.get("lamp"));
