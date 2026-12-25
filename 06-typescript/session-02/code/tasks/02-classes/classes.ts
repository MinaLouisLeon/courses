// Task 02: classes and inheritance. Write the classes described below, then run  npm test.
// Remember: no parameter properties (constructor(private x: string)) — declare the field, then assign it.

// 1. An abstract class PaymentMethod:
//    - abstract readonly label: string
//    - abstract fee(total: number): number
//    - canPay(total: number): boolean → true when total > 0
//    - summary(total: number): string → "Card ending 4417: 1,450 EGP + 0 EGP fee"
//      (label, the total and the fee, with toLocaleString("en-US"))
export abstract class PaymentMethod {
  // TODO
}

// 2. CashOnDelivery: label "Cash on delivery", fee 10, and canPay only up to 5,000 EGP (override, using super)
export class CashOnDelivery extends PaymentMethod {
  // TODO
}

// 3. Card: constructor(last4: string). Keep last4 in a #private field. label "Card ending 4417", fee 0.
//    A method matches(last4: string): boolean
export class Card extends PaymentMethod {
  // TODO
}

// 4. Wallet: constructor(provider: "Vodafone Cash" | "InstaPay", phone: string), both readonly.
//    label "InstaPay (01012345678)", fee 1% of the total rounded up
export class Wallet extends PaymentMethod {
  // TODO
}

// 5. Inventory: keeps stock per product id in a PRIVATE Map<string, number>
//    - constructor(stock: Record<string, number>)
//    - get totalUnits(): number  (sum of all stock)
//    - available(id: string): number  (0 for unknown ids)
//    - reserve(id: string, qty: number): boolean  (takes qty off and returns true, or returns false and changes nothing)
//    - static readonly LOW_STOCK = 10 and lowStock(): string[]  (ids with stock below LOW_STOCK and above 0)
export class Inventory {
  // TODO
}

// 6. checkout: pick the first method in the list that canPay(total); return its summary, or "No payment method available"
export function checkout(total: number, methods: PaymentMethod[]): string {
  // TODO
}
