// Formatting money. Prices are whole Egyptian pounds everywhere in ShopLite.
const egp = new Intl.NumberFormat("en-US");

/** 1450 → "1,450 EGP" */
export const formatEGP = (amount: number): string => `${egp.format(amount)} EGP`;
