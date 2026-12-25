// Solution: Task 01
const shopName = "ShopLite";
const productName = "Calm H5 headphones";
const price = 2300;
let stock = 8;
stock -= 3;
const onSale = false;

console.log(`${shopName}: ${productName} costs ${price} EGP (${stock} left)`);

let rating;
console.log(typeof price, typeof productName, typeof onSale, typeof rating);
