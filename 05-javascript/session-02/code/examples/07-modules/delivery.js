// delivery.js: a default export and a named export
import { formatEGP } from "./money.js";

export const FREE_FROM = 1000;

export default function deliveryText(subtotal) {
  return subtotal >= FREE_FROM ? "Free delivery" : `Delivery ${formatEGP(60)}`;
}
