// Solution: Task 03
export type OrderStatus = "pending" | "packed" | "shipped" | "delivered" | "cancelled";

export function statusLabel(status: OrderStatus): string {
  switch (status) {
    case "pending":
      return "Order received";
    case "packed":
      return "Packed";
    case "shipped":
      return "On its way";
    case "delivered":
      return "Delivered";
    case "cancelled":
      return "Cancelled";
    default: {
      const unhandled: never = status;
      throw new Error(`Unknown status: ${String(unhandled)}`);
    }
  }
}

export function parsePrice(input: number | string): number | null {
  if (typeof input === "number") {
    return Number.isFinite(input) ? input : null;
  }
  const cleaned = input.replaceAll(",", "").replace("EGP", "").trim();
  if (cleaned === "") return null;
  const value = Number(cleaned);
  return Number.isFinite(value) ? value : null;
}

export type Payment =
  | { kind: "cash" }
  | { kind: "card"; last4: string }
  | { kind: "wallet"; provider: "Vodafone Cash" | "InstaPay"; phone: string };

export function describePayment(payment: Payment): string {
  switch (payment.kind) {
    case "cash":
      return "Cash on delivery";
    case "card":
      return `Card ending ${payment.last4}`;
    case "wallet":
      return `${payment.provider} (${payment.phone})`;
  }
}

export function paymentFee(payment: Payment, total: number): number {
  if (payment.kind === "cash") return 10;
  if (payment.kind === "card") return 0;
  return Math.ceil(total * 0.01);
}
