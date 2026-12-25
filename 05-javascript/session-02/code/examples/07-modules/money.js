// money.js: named exports
export const VAT = 0.14;

export function formatEGP(amount) {
  return `${amount.toLocaleString("en-EG")} EGP`;
}
