// money.ts: named exports
const egp = new Intl.NumberFormat("en-US");

export const formatEGP = (amount: number): string => `${egp.format(amount)} EGP`;
export const VAT = 0.14;
