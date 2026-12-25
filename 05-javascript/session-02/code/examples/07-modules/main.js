// main.js: import what you need
import deliveryText, { FREE_FROM } from "./delivery.js";
import { formatEGP, VAT } from "./money.js";

console.log(formatEGP(1450));
console.log(deliveryText(850), "|", deliveryText(1200));
console.log(`Free from ${formatEGP(FREE_FROM)}; VAT ${Math.round(VAT * 100)}%`);
