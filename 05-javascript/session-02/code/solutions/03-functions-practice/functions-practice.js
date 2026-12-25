// Solution: Task 03
export function lineTotal(price, qty = 1) {
  return price * qty;
}

export const applyDiscount = (amount, percent) => Math.round(amount - (amount * percent) / 100);

export function cartSubtotal(...lineTotals) {
  let sum = 0;
  for (const value of lineTotals) sum += value;
  return sum;
}

export function installments(total, months) {
  const base = Math.floor(total / months);
  let extra = total - base * months;
  const result = [];
  for (let i = 0; i < months; i++) {
    if (extra > 0) {
      result.push(base + 1);
      extra--;
    } else {
      result.push(base);
    }
  }
  return result;
}

export function makeOrderNumbers(prefix) {
  let count = 0;
  return () => {
    count++;
    return `${prefix}${count}`;
  };
}
