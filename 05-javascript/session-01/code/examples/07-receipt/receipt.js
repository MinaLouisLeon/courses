// A small ShopLite receipt with variables, types and operators.  Run:  node receipt.js

const customer = "Layla Hassan";
const governorate = "Alexandria";

const mousePrice = 350;
const mouseQty = 2;
const lampPrice = 650;
const lampQty = 1;

const subtotal = mousePrice * mouseQty + lampPrice * lampQty;   // 1350
const freeDeliveryFrom = 1000;
const deliveryFee = subtotal >= freeDeliveryFrom ? 0 : 60;
const couponPercent = 10;
const discount = Math.round(subtotal * couponPercent / 100);
const total = subtotal - discount + deliveryFee;

const egp = new Intl.NumberFormat("en-EG", { style: "currency", currency: "EGP", maximumFractionDigits: 0 });

console.log(`ShopLite receipt for ${customer} (${governorate})`);
console.log("-".repeat(36));
console.log(`Glide M2 mouse × ${mouseQty}`.padEnd(24), egp.format(mousePrice * mouseQty).padStart(12));
console.log(`Arc LED lamp × ${lampQty}`.padEnd(24), egp.format(lampPrice * lampQty).padStart(12));
console.log("Subtotal".padEnd(24), egp.format(subtotal).padStart(12));
console.log(`Coupon (${couponPercent}%)`.padEnd(24), ("-" + egp.format(discount)).padStart(12));
console.log("Delivery".padEnd(24), (deliveryFee === 0 ? "Free" : egp.format(deliveryFee)).padStart(12));
console.log("-".repeat(36));
console.log("Total".padEnd(24), egp.format(total).padStart(12));
