// Solution: Task 03
export const saveCart = (cart) => JSON.stringify(cart);

const isValidLine = (line) =>
  line !== null &&
  typeof line === "object" &&
  typeof line.id === "string" &&
  line.id !== "" &&
  Number.isInteger(line.qty) &&
  line.qty > 0;

export function loadCart(text) {
  if (!text) return [];
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    return [];
  }
  if (!Array.isArray(data)) return [];
  return data.filter(isValidLine).map(({ id, qty }) => ({ id, qty }));
}
