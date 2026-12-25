// Inheritance, abstract classes and interfaces.   Run:  node examples/04-inheritance/inheritance.ts

// An interface that classes can promise to follow
interface Describable {
  describe(): string;
}

// An abstract class: a base that can't be created directly, with some methods left for subclasses
abstract class PaymentMethod implements Describable {
  protected readonly createdAt = new Date("2026-11-26");   // protected: this class and its subclasses

  abstract readonly label: string;          // every subclass must provide these
  abstract fee(total: number): number;

  canPay(total: number): boolean {          // a normal method: inherited as it is, or overridden
    return total > 0;
  }

  describe(): string {
    return `${this.label} (fee on 1,000 EGP: ${this.fee(1000)} EGP)`;
  }
}

class CashOnDelivery extends PaymentMethod {
  readonly label = "Cash on delivery";
  fee(): number {
    return 10;
  }
  override canPay(total: number): boolean {   // override: says this replaces the parent's method
    return super.canPay(total) && total <= 5000;   // super: call the parent's version
  }
}

class Card extends PaymentMethod {
  readonly label: string;
  readonly #last4: string;
  constructor(last4: string) {
    super();                                // a subclass constructor must call super() first
    this.#last4 = last4;
    this.label = `Card ending ${last4}`;
  }
  fee(): number {
    return 0;
  }
  matches(last4: string): boolean {
    return this.#last4 === last4;
  }
}

class Wallet extends PaymentMethod {
  readonly label = "Mobile wallet";
  fee(total: number): number {
    return Math.ceil(total * 0.01);
  }
}

// Polymorphism: one function works with every subclass through the base type
function checkout(total: number, method: PaymentMethod): string {
  if (!method.canPay(total)) return `${method.label} isn't available for ${total} EGP`;
  return `${total + method.fee(total)} EGP with ${method.label}`;
}

const methods: PaymentMethod[] = [new CashOnDelivery(), new Card("4417"), new Wallet()];
for (const m of methods) {
  console.log(checkout(1450, m), "|", m.describe());
}
console.log(checkout(7250, new CashOnDelivery()));
// new PaymentMethod();   // Error: Cannot create an instance of an abstract class.

// instanceof narrows to a class
const chosen: PaymentMethod = methods[1]!;
if (chosen instanceof Card) {
  console.log("Card matches 4417?", chosen.matches("4417"));
}

// Composition is often simpler than deep inheritance: one level of subclasses is usually plenty
