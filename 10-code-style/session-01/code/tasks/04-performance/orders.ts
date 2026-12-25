// The orders for the board. Don't change this file.
export interface Order {
  id: string;
  customer: string;
  total: number;
  placedAt: string; // ISO date
  packed: boolean;
}

const customers = ["Salma", "Omar", "Nour", "Youssef", "Mariam", "Karim", "Laila", "Hassan"];

export function makeOrders(count: number): Order[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `SL-${1001 + i}`,
    customer: customers[i % customers.length]!,
    total: 300 + ((i * 173) % 2700),
    placedAt: new Date(Date.UTC(2026, 11, 1, 9) + i * 3_600_000).toISOString(),
    packed: false,
  }));
}
