const egp = new Intl.NumberFormat("en-EG", { maximumFractionDigits: 0 });

/** 1450 → "1,450 EGP" */
export const formatEGP = (amount: number) => `${egp.format(amount)} EGP`;
