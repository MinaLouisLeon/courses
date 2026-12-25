// A tiny module used by 04-modules-and-fs.ts
const egp = new Intl.NumberFormat("en-US");

export const formatEGP = (amount: number): string => `${egp.format(amount)} EGP`;
