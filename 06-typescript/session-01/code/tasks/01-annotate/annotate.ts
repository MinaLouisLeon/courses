// Task 01: add types. With strict mode on, every parameter without a type is an error ("implicitly has an 'any' type").
// Add the types described in the comments until  npm test  passes. Don't change what the functions do.

// 1. A type alias for the governorates the shop delivers to in this task
export type Governorate = "Cairo" | "Alexandria" | "Giza" | "Gharbia" | "Aswan";

// 2. Give these constants explicit types: a string, a number, and a READ-ONLY array of Governorate
export const SHOP_NAME = "ShopLite";
export const FREE_FROM = 1000;
export const NEAR = ["Cairo", "Alexandria", "Giza"];

// 3. Type the parameters and the return value (number)
export function deliveryFee(governorate, subtotal) {
  if (subtotal >= FREE_FROM) return 0;
  return NEAR.includes(governorate) ? 60 : 85;
}

// 4. formatEGP takes a number and returns a string
export const formatEGP = (amount) => `${amount.toLocaleString("en-US")} EGP`;

// 5. Write a type alias Line = { name: string; price: number; qty: number } and use it here.
//    Return type: number.
export function subtotal(lines) {
  let sum = 0;
  for (const line of lines) sum += line.price * line.qty;
  return sum;
}

// 6. coupon is a string or undefined; the function returns a string
export function couponLabel(coupon) {
  return coupon === undefined ? "No coupon" : `Coupon: ${coupon.toUpperCase()}`;
}
