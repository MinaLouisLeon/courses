const egp = new Intl.NumberFormat("en-EG", { maximumFractionDigits: 0 });
export const formatEGP = (amount: number) => `${egp.format(amount)} EGP`;
