// Classes.   Run:  node examples/03-classes/classes.ts

class Cart {
  // Fields with types (and initial values)
  readonly id: string;
  private lines: { productId: string; qty: number }[] = [];   // private: only code inside Cart can use it (checked by tsc)
  #coupon = "";                                                // #private: really private at run time too (JavaScript)
  static readonly MAX_QTY = 5;                                 // static: belongs to the class, not to each cart

  constructor(id: string) {
    this.id = id;
  }

  add(productId: string, qty = 1): void {
    const line = this.lines.find((l) => l.productId === productId);
    if (line) {
      line.qty = Math.min(line.qty + qty, Cart.MAX_QTY);
    } else {
      this.lines.push({ productId, qty: Math.min(qty, Cart.MAX_QTY) });
    }
  }

  // A getter: read like a property, calculated each time
  get count(): number {
    return this.lines.reduce((sum, l) => sum + l.qty, 0);
  }

  // A setter with validation
  set coupon(code: string) {
    this.#coupon = code.trim().toUpperCase();
  }
  get coupon(): string {
    return this.#coupon;
  }

  // A static factory method
  static fromIds(id: string, productIds: string[]): Cart {
    const cart = new Cart(id);
    for (const p of productIds) cart.add(p);
    return cart;
  }
}

const cart = Cart.fromIds("C-1", ["mouse", "mouse", "lamp"]);
cart.add("mouse", 10);
cart.coupon = "  welcome10 ";
console.log(cart.id, cart.count, cart.coupon, Cart.MAX_QTY);
// cart.lines;            // Error: Property 'lines' is private and only accessible within class 'Cart'.
// cart.id = "C-2";       // Error: Cannot assign to 'id' because it is a read-only property.

// Parameter properties are a TypeScript shortcut that declares and assigns fields in one go:
//   constructor(private readonly id: string) {}
// They generate code, so they aren't allowed with erasableSyntaxOnly (Node.js type stripping, the Vite template).
// Write the field and the assignment instead, as above.

// A class is also a type: a value of type Cart has its public members
function describe(c: Cart): string {
  return `${c.id}: ${c.count} items`;
}
console.log(describe(cart));
