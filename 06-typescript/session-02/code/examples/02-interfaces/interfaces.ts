// Interfaces.   Run:  node examples/02-interfaces/interfaces.ts

// An interface describes an object's shape, like a type alias
interface Product {
  readonly id: string;
  name: string;
  price: number;
  was: number | null;
  tags?: string[];
}

// Interfaces can extend other interfaces
interface DigitalProduct extends Product {
  downloadUrl: string;
}

// ...and several at once
interface Timestamped {
  createdAt: Date;
}
interface Order extends Timestamped {
  id: string;
  lines: { productId: string; qty: number }[];
}

// Methods and function properties
interface PriceFormatter {
  currency: string;
  format(amount: number): string;            // method syntax
  formatRange: (min: number, max: number) => string;   // property holding a function
}
const egp: PriceFormatter = {
  currency: "EGP",
  format(amount) {
    return `${amount.toLocaleString("en-US")} ${this.currency}`;
  },
  formatRange(min, max) {
    return `${min}–${max} ${this.currency}`;
  },
};

// Index signatures: any number of keys with the same value type
interface Specs {
  [name: string]: string;
}
const specs: Specs = { Weight: "1.1 kg", Warranty: "1 year" };
// Record<string, string> means the same thing and is often shorter
const fees: Record<"Cairo" | "Giza", number> = { Cairo: 60, Giza: 60 };

// Declaration merging: two interfaces with the same name combine (types can't do this).
// Libraries use it so you can add your own fields to their types.
interface Settings {
  currency: string;
}
interface Settings {
  language: "en" | "ar";
}
const settings: Settings = { currency: "EGP", language: "ar" };

const ebook: DigitalProduct = { id: "guide", name: "Desk setup guide", price: 99, was: null, downloadUrl: "/guide.pdf" };
const order: Order = { id: "SL-1", createdAt: new Date("2026-11-26"), lines: [{ productId: "lamp", qty: 1 }] };
console.log(egp.format(1450), "|", egp.formatRange(350, 2300));
console.log(specs.Weight, fees.Cairo, settings.language, ebook.downloadUrl, order.lines.length);

// interface or type? Both describe objects. This course uses:
//   interface: object shapes that may be extended or implemented by classes
//   type:      unions, literal types, function types, tuples, and anything built from other types
type Status = "pending" | "shipped";        // only a type alias can do this
const s: Status = "shipped";
console.log(s);
