// Runs every decorator example:  npm run decorators
import "./polyfill.js";
import { Cart } from "./method.js";
import { registry } from "./class.js";
import { CartLine } from "./field-accessor.js";
import { CheckoutForm, validate } from "./metadata.js";

console.log("\n1. Method decorator");
new Cart().add(650, 2);

console.log("\n2. Class decorator");
console.log("registry:", [...registry.keys()]);

console.log("\n3. Field and accessor decorators");
const line = new CartLine();
line.qty = 9;
console.log(JSON.stringify(line.name), "qty:", line.qty);

console.log("\n4. Metadata");
const form = new CheckoutForm();
form.fullName = "Layla Hassan";
console.log(validate(form));
