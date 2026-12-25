// Homework one solution: order summary
const customer = "Omar Fathy";
const governorate = "Gharbia";

const itemName = "Calm H5 noise-cancelling headphones";
const unitPrice = 2300;
const quantity = 2;
const giftWrap = true;
const giftWrapFee = 25;

const subtotal = unitPrice * quantity + (giftWrap ? giftWrapFee * quantity : 0);
const remoteGovernorate = governorate !== "Cairo" && governorate !== "Alexandria" && governorate !== "Giza";
const deliveryFee = subtotal >= 3000 ? 0 : remoteGovernorate ? 85 : 60;
const deliveryDays = remoteGovernorate ? "3–5" : "1–2";
const total = subtotal + deliveryFee;
const canPayCash = total <= 5000;

const egp = new Intl.NumberFormat("en-EG", { style: "currency", currency: "EGP", maximumFractionDigits: 0 });

console.log(`Order for ${customer}, delivered to ${governorate}`);
console.log(`${quantity} × ${itemName}`);
console.log(`Gift wrap: ${giftWrap ? "yes" : "no"}`);
console.log(`Subtotal: ${egp.format(subtotal)}`);
console.log(`Delivery: ${deliveryFee === 0 ? "free" : egp.format(deliveryFee)} (${deliveryDays} working days)`);
console.log(`Total: ${egp.format(total)}`);
console.log(`Cash on delivery: ${canPayCash ? "available" : "not available above 5,000 EGP"}`);
