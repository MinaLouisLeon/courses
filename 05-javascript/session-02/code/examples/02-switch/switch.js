// switch: one value, many exact cases.  Run:  node switch.js

const status = "shipped";

switch (status) {
  case "pending":
    console.log("We received your order.");
    break;
  case "packed":
    console.log("Your order is packed.");
    break;
  case "shipped":
    console.log("Your order is with the courier.");
    break;
  case "delivered":
    console.log("Delivered. Enjoy!");
    break;
  default:
    console.log("Unknown status:", status);
}

// Grouping cases: several values share one block (deliberate fall-through)
const day = "Friday";
switch (day) {
  case "Friday":
  case "Saturday":
    console.log("Weekend: deliveries resume on Sunday.");
    break;
  default:
    console.log("Working day: delivery today if ordered before 2 pm.");
}

// switch compares with === : "1" doesn't match 1
const choice = "1";
switch (choice) {
  case 1:
    console.log("number one");
    break;
  case "1":
    console.log("string one");
    break;
}

// For simple value → value mappings, an object lookup is often clearer (Session 3)
const messages = { pending: "Received", packed: "Packed", shipped: "On the way", delivered: "Delivered" };
console.log(messages[status] ?? "Unknown");
