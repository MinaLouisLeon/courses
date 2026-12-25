// Delivery rules. Start from your Session 2 task 01 solution. Run: npm test
export const FREE_FROM = 1000;
export const NEAR = ["Cairo", "Alexandria", "Giza"];
export const NEAR_FEE = 60;
export const FAR_FEE = 85;

// TODO: all 27 governorates, A–Z (the UX audit found Gharbia missing)
export const GOVERNORATES = [];

export const isNear = (governorate) => NEAR.includes(governorate);

export function deliveryFee(governorate, subtotal) {
  // TODO
}

export function deliveryDays(governorate) {
  // TODO: "1–2" near, "3–5" elsewhere
}
