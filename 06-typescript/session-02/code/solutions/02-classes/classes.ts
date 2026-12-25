// Solution: Task 02
const egp = (n: number) => n.toLocaleString("en-US");

export abstract class PaymentMethod {
  abstract readonly label: string;
  abstract fee(total: number): number;

  canPay(total: number): boolean {
    return total > 0;
  }

  summary(total: number): string {
    return `${this.label}: ${egp(total)} EGP + ${egp(this.fee(total))} EGP fee`;
  }
}

export class CashOnDelivery extends PaymentMethod {
  readonly label = "Cash on delivery";
  fee(): number {
    return 10;
  }
  override canPay(total: number): boolean {
    return super.canPay(total) && total <= 5000;
  }
}

export class Card extends PaymentMethod {
  readonly label: string;
  readonly #last4: string;
  constructor(last4: string) {
    super();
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

export class Wallet extends PaymentMethod {
  readonly provider: "Vodafone Cash" | "InstaPay";
  readonly phone: string;
  readonly label: string;
  constructor(provider: "Vodafone Cash" | "InstaPay", phone: string) {
    super();
    this.provider = provider;
    this.phone = phone;
    this.label = `${provider} (${phone})`;
  }
  fee(total: number): number {
    return Math.ceil(total * 0.01);
  }
}

export class Inventory {
  static readonly LOW_STOCK = 10;
  private stock: Map<string, number>;

  constructor(stock: Record<string, number>) {
    this.stock = new Map(Object.entries(stock));
  }

  get totalUnits(): number {
    let sum = 0;
    for (const units of this.stock.values()) sum += units;
    return sum;
  }

  available(id: string): number {
    return this.stock.get(id) ?? 0;
  }

  reserve(id: string, qty: number): boolean {
    const units = this.available(id);
    if (qty <= 0 || qty > units) return false;
    this.stock.set(id, units - qty);
    return true;
  }

  lowStock(): string[] {
    return [...this.stock].filter(([, units]) => units > 0 && units < Inventory.LOW_STOCK).map(([id]) => id);
  }
}

export function checkout(total: number, methods: PaymentMethod[]): string {
  const method = methods.find((m) => m.canPay(total));
  return method ? method.summary(total) : "No payment method available";
}
